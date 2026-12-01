import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
  arrayMove,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { SECTION_META, sectionIcon } from '../../utils/sections';

function SortableRow({ id, label, icon, fixed, hidden, onToggle, disabled }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id, disabled: fixed || disabled });

  return (
    <div
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`section-row d-flex align-items-center gap-2 px-3 py-2 rounded-3 bg-white ${
        isDragging ? 'shadow border-primary' : 'border'
      }`}
    >
      {fixed ? (
        <i className="bi bi-pin-angle-fill text-secondary" title="Fixed section"></i>
      ) : (
        <i
          className="bi bi-grip-vertical text-secondary drag-handle"
          style={{ cursor: 'grab' }}
          {...attributes}
          {...listeners}
        ></i>
      )}
      <i className={`bi ${icon} text-navy`}></i>
      <span className={`flex-grow-1 small fw-medium ${hidden ? 'text-decoration-line-through text-secondary' : ''}`}>
        {label}
      </span>
      {!fixed && (
        <div className="form-check form-switch m-0">
          <input
            className="form-check-input"
            type="checkbox"
            role="switch"
            checked={!hidden}
            onChange={(e) => onToggle(id, e.target.checked)}
            title={hidden ? 'Show this section' : 'Hide this section'}
          />
        </div>
      )}
    </div>
  );
}

// Drag-and-drop section order + visibility toggles.
// Changes are applied optimistically and persisted via onPersist.
export default function SectionManager({ order, hidden, onChange }) {
  const [saving, setSaving] = useState(false);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor)
  );

  const allIds = SECTION_META.map((s) => s.id);

  // The sortable list is the full known section set so hidden sections
  // can still be reordered/re-shown.
  const items = order.length === allIds.length ? order : [...order, ...allIds.filter((id) => !order.includes(id))];

  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    const oldIndex = items.indexOf(active.id);
    const newIndex = items.indexOf(over.id);
    const newOrder = arrayMove(items, oldIndex, newIndex);
    setSaving(true);
    Promise.resolve(onChange(newOrder, hidden)).finally(() => setSaving(false));
  };

  const handleToggle = (id, show) => {
    const newHidden = show
      ? hidden.filter((h) => h !== id)
      : [...hidden, id];
    setSaving(true);
    Promise.resolve(onChange(items, newHidden)).finally(() => setSaving(false));
  };

  return (
    <div className="card card-custom p-3">
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span className="fw-bold text-navy small">
          <i className="bi bi-sliders me-1"></i>Sections
        </span>
        {saving && <span className="badge bg-info text-dark">saving…</span>}
      </div>
      <p className="text-secondary mb-2" style={{ fontSize: '.78rem' }}>
        Drag to reorder. Toggle to hide/show. Hiding never deletes data.
      </p>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={items} strategy={verticalListSortingStrategy}>
          <div className="d-flex flex-column gap-2">
            {items.map((id) => {
              const meta = SECTION_META.find((s) => s.id === id);
              return (
                <SortableRow
                  key={id}
                  id={id}
                  label={meta.label}
                  icon={meta.icon}
                  fixed={!!meta.fixed}
                  hidden={hidden.includes(id)}
                  onToggle={handleToggle}
                  disabled={saving}
                />
              );
            })}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
