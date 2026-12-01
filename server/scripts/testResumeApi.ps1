# QA script: exercises the full resume API flow and prints PASS/FAIL lines.
$base = 'http://localhost:5000'
$fail = 0
function Check($name, $cond) {
  if ($cond) { Write-Output "PASS  $name" } else { Write-Output "FAIL  $name"; $script:fail++ }
}

# login / register
$b = @{ name='Builder Tester'; email='builder@smartresume.dev'; password='Password123' } | ConvertTo-Json
try {
  $reg = Invoke-RestMethod -Uri "$base/api/auth/register" -Method Post -ContentType 'application/json' -Body $b
  $tok = $reg.token
  Check "register" ($tok.Length -gt 20)
} catch {
  $l = Invoke-RestMethod -Uri "$base/api/auth/login" -Method Post -ContentType 'application/json' -Body $b
  $tok = $l.token
  Check "login" ($tok.Length -gt 20)
}
$H = @{ Authorization = "Bearer $tok" }

# create
$cr = Invoke-RestMethod -Uri "$base/api/resumes" -Method Post -ContentType 'application/json' -Headers $H -Body '{}'
$id = $cr.resume._id
Check "create resume" ($null -ne $id)

# update (full builder payload)
$payload = @{
  title = 'QA Resume'
  status = 'complete'
  selectedTemplate = 'fresher'
  personalDetails = @{ fullName='Builder Tester'; email='builder@smartresume.dev'; phone='+91 9000000000'; location='Pune'; professionalTitle='SDE'; linkedin='https://linkedin.com/in/bt'; github='https://github.com/bt'; portfolio='https://bt.dev' }
  professionalSummary = 'QA summary text.'
  education = @(@{ degree='B.E.'; institution='COEP'; specialization='IT'; startYear='2019'; endYear='2023'; grade='9.0'; description='ok' })
  technicalSkills = @(@{ name='React'; category='framework' }, @{ name='Node.js'; category='framework' })
  projects = @(@{ title='P1'; techStack=@('React'); description='d'; githubUrl=''; duration='2 months' })
  internships = @(@{ company='Infy'; role='Intern'; startDate='2022-05'; endDate='2022-07'; responsibilities='r'; techStack=@('Java') })
  workExperience = @(@{ company='TCS'; jobTitle='SDE'; employmentType='full-time'; startDate='2023-07'; endDate=''; current=$true; responsibilities='resp'; achievements=@('a1','a2') })
  certifications = @(@{ name='AZ-900'; organization='Microsoft'; issueDate='2024-01'; credentialId='X1'; credentialUrl='https://x' })
  achievements = @(@{ title='Winner'; description='desc'; date='2023' })
  sectionOrder = @('personal','summary','education','technicalSkills','projects','internships','workExperience','certifications','achievements')
  hiddenSections = @('internships')
} | ConvertTo-Json -Depth 6
$up = Invoke-RestMethod -Uri "$base/api/resumes/$id" -Method Put -ContentType 'application/json' -Headers $H -Body $payload
Check "update template fresher" ($up.resume.selectedTemplate -eq 'fresher')
Check "update education" ($up.resume.education.Count -eq 1)
Check "update skills" ($up.resume.technicalSkills.Count -eq 2)
Check "update hidden" ($up.resume.hiddenSections -contains 'internships')

# sections patch
$sec = @{ sectionOrder = @('personal','summary','projects','education','technicalSkills','internships','workExperience','certifications','achievements'); hiddenSections = @() } | ConvertTo-Json
$ps = Invoke-RestMethod -Uri "$base/api/resumes/$id/sections" -Method Patch -ContentType 'application/json' -Headers $H -Body $sec
Check "sections order" ($ps.sectionOrder[2] -eq 'projects')
Check "sections hidden cleared" ($ps.hiddenSections.Count -eq 0)

# template patch
$ptr = Invoke-RestMethod -Uri "$base/api/resumes/$id/template" -Method Patch -ContentType 'application/json' -Headers $H -Body (@{ template='modern' } | ConvertTo-Json)
Check "template switch" ($ptr.selectedTemplate -eq 'modern')

# persistence
$g = (Invoke-RestMethod -Uri "$base/api/resumes/$id" -Headers $H).resume
Check "persisted projects" ($g.projects.Count -eq 1)
Check "persisted order" ($g.sectionOrder[2] -eq 'projects')

# duplicate
$dup = Invoke-RestMethod -Uri "$base/api/resumes/$id/duplicate" -Method Post -ContentType 'application/json' -Headers $H
Check "duplicate" ($dup.resume.title -like '*Copy*')

# list
$list = (Invoke-RestMethod -Uri "$base/api/resumes" -Headers $H).resumes
Check "list >= 2" ($list.Count -ge 2)

# invalid id returns 400 (not crash)
$code = 0
try { Invoke-RestMethod -Uri "$base/api/resumes/notanid" -Headers $H | Out-Null } catch { $code = [int]$_.Exception.Response.StatusCode }
Check "invalid id -> 400" ($code -eq 400)

# invalid sectionOrder rejected
$code = 0
try { Invoke-RestMethod -Uri "$base/api/resumes/$id/sections" -Method Patch -ContentType 'application/json' -Headers $H -Body (@{ sectionOrder=@('personal','bogus') } | ConvertTo-Json) | Out-Null } catch { $code = [int]$_.Exception.Response.StatusCode }
Check "bad sectionOrder -> 400" ($code -eq 400)

# unauthorized
$code = 0
try { Invoke-RestMethod -Uri "$base/api/resumes/$id" | Out-Null } catch { $code = [int]$_.Exception.Response.StatusCode }
Check "no token -> 401" ($code -eq 401)

# cross-user isolation
$b2 = @{ name='Second User'; email='second@smartresume.dev'; password='Password123' } | ConvertTo-Json
try { $r2 = Invoke-RestMethod -Uri "$base/api/auth/register" -Method Post -ContentType 'application/json' -Body $b2 } catch { $r2 = Invoke-RestMethod -Uri "$base/api/auth/login" -Method Post -ContentType 'application/json' -Body (@{ email='second@smartresume.dev'; password='Password123' } | ConvertTo-Json) }
$H2 = @{ Authorization = "Bearer $($r2.token)" }
$code = 0
try { Invoke-RestMethod -Uri "$base/api/resumes/$id" -Headers $H2 | Out-Null } catch { $code = [int]$_.Exception.Response.StatusCode }
Check "cross-user GET -> 404" ($code -eq 404)

# delete duplicate
$del = Invoke-RestMethod -Uri "$base/api/resumes/$($dup.resume._id)" -Method Delete -Headers $H
Check "delete duplicate" ($del.success -eq $true)

# server still alive after all operations
$h = Invoke-RestMethod -Uri "$base/api/health"
Check "server alive" ($h.success -eq $true)

Write-Output "-----"
if ($fail -eq 0) { Write-Output "ALL TESTS PASSED" } else { Write-Output "$fail TESTS FAILED" }
