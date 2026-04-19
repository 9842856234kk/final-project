import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPlus, FaTrash, FaEdit, FaSave } from "react-icons/fa";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

/* ================= API ================= */
const API_CLASS = "http://localhost:5000/api/classsubjects";
const API_SECTION = "http://localhost:5000/api/sections";
const API_TERM = "http://localhost:5000/api/terms";

export default function ClassSubject() {
  const [classes, setClasses] = useState([]);
  const [_sections, _setSections] = useState([]);
  const [terms, setTerms] = useState([]);

  const [form, setForm] = useState({ className: "", subjects: [] });
  const [newSection, setNewSection] = useState("");
  const [newTerm, setNewTerm] = useState("");

  const [editId, setEditId] = useState(null);
  const [editValue, setEditValue] = useState("");

  const [editSectionId, setEditSectionId] = useState(null);
  const [editSectionValue, setEditSectionValue] = useState("");

  /* ================= FETCH ================= */
  const fetchClasses = async () => {
    const res = await axios.get(API_CLASS);
    setClasses(res.data.data || []);
  };

  const fetchSections = async () => {
    const res = await axios.get(API_SECTION);
    _setSections(res.data.data || []);
  };

  const fetchTerms = async () => {
    const res = await axios.get(API_TERM);
    setTerms(res.data.data || []);
  };

  useEffect(() => {
    fetchClasses();
    fetchSections();
    fetchTerms();
  }, []);

  /* ================= CLASS ================= */
  const addClass = async () => {
    if (!form.className.trim()) return alert("Class name required");

    await axios.post(API_CLASS, {
      className: form.className,
      subjects: [],
    });

    setForm({ className: "", subjects: [] });
    fetchClasses();
  };

  const deleteClass = async (id) => {
    if (!window.confirm("Delete class?")) return;
    await axios.delete(`${API_CLASS}/${id}`);
    fetchClasses();
  };

  const saveEdit = async (id) => {
    if (!editValue.trim()) return;

    await axios.put(`${API_CLASS}/${id}`, {
      className: editValue,
    });

    setEditId(null);
    fetchClasses();
  };

  /* ================= SUBJECT ================= */
  const updateSubjects = async (classId, subjects) => {
    await axios.put(`${API_CLASS}/${classId}`, { subjects });
    fetchClasses();
  };

  /* ================= DRAG ================= */
  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const reordered = Array.from(classes);
    const [removed] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, removed);

    setClasses(reordered);

    await axios.put(`${API_CLASS}/reorder`, {
      classes: reordered.map((c, i) => ({
        _id: c._id,
        order: i,
      })),
    });
  };

  /* ================= SECTION ================= */
  const addSection = async (className) => {
    if (!className || !newSection.trim()) return alert("Enter section");

    await axios.post(API_SECTION, {
      className,
      name: newSection.trim(),
    });

    setNewSection("");
    fetchSections();
  };

  const deleteSection = async (id) => {
    if (!window.confirm("Delete section?")) return;
    await axios.delete(`${API_SECTION}/${id}`);
    fetchSections();
  };

  const saveEditSection = async (id) => {
    if (!editSectionValue.trim()) return;

    await axios.put(`${API_SECTION}/${id}`, {
      name: editSectionValue,
    });

    setEditSectionId(null);
    fetchSections();
  };

  /* ================= TERM ================= */
  const addTerm = async () => {
    if (!newTerm.trim()) return;

    await axios.post(API_TERM, { name: newTerm });
    setNewTerm("");
    fetchTerms();
  };

  const deleteTerm = async (id) => {
    await axios.delete(`${API_TERM}/${id}`);
    fetchTerms();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-300 to-cyan-400 p-6 flex justify-center">
      <div className="w-full max-w-5xl bg-white rounded-3xl p-8 shadow-2xl space-y-6">
        <h1 className="text-3xl font-bold text-center">
          Class & Subject Management
        </h1>

        {/* ADD CLASS */}
        <div className="flex gap-2">
          <input
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            className="flex-1 p-3 border rounded"
            placeholder="Enter Class"
          />
          <button
            onClick={addClass}
            className="bg-green-500 text-white px-4 rounded"
          >
            <FaPlus />
          </button>
        </div>

        {/* DRAG CLASSES */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="classes">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {classes.map((cls, index) => (
                  <Draggable key={cls._id} draggableId={cls._id} index={index}>
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className="p-4 mb-4 bg-indigo-50 rounded"
                      >
                        {/* CLASS HEADER */}
                        <div className="flex justify-between items-center">
                          {editId === cls._id ? (
                            <input
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                            />
                          ) : (
                            <h2 className="font-bold">{cls.className}</h2>
                          )}

                          <div className="flex gap-2">
                            {editId === cls._id ? (
                              <FaSave onClick={() => saveEdit(cls._id)} />
                            ) : (
                              <FaEdit
                                onClick={() => {
                                  setEditId(cls._id);
                                  setEditValue(cls.className);
                                }}
                              />
                            )}
                            <FaTrash onClick={() => deleteClass(cls._id)} />
                          </div>
                        </div>

                        {/* SUBJECT */}
                        <div className="mt-3 flex flex-wrap gap-2">
                          {cls.subjects?.map((subj, idx) => (
                            <SubjectItem
                              key={idx}
                              subj={subj}
                              cls={cls}
                              updateSubjects={updateSubjects}
                            />
                          ))}
                          <AddSubject
                            cls={cls}
                            updateSubjects={updateSubjects}
                          />
                        </div>

                        {/* SECTION */}
                        <div className="mt-4">
                          <h3 className="font-semibold">Sections</h3>

                          <div className="flex gap-2 mt-2">
                            <input
                              value={newSection}
                              onChange={(e) => setNewSection(e.target.value)}
                              className="border px-2"
                              placeholder="Add Section"
                            />
                            <button
                              onClick={() => addSection(cls.className)}
                              className="bg-green-500 text-white px-2"
                            >
                              +
                            </button>
                          </div>

                          <div className="flex gap-2 mt-2 flex-wrap">
                            {_sections
                              .filter((s) => s.className === cls.className)
                              .map((sec) => (
                                <div
                                  key={sec._id}
                                  className="flex items-center gap-2 bg-white px-2 py-1 border rounded"
                                >
                                  {editSectionId === sec._id ? (
                                    <input
                                      value={editSectionValue}
                                      onChange={(e) =>
                                        setEditSectionValue(e.target.value)
                                      }
                                    />
                                  ) : (
                                    <span>{sec.name}</span>
                                  )}

                                  {editSectionId === sec._id ? (
                                    <FaSave
                                      onClick={() => saveEditSection(sec._id)}
                                    />
                                  ) : (
                                    <FaEdit
                                      onClick={() => {
                                        setEditSectionId(sec._id);
                                        setEditSectionValue(sec.name);
                                      }}
                                    />
                                  )}

                                  <FaTrash
                                    onClick={() => deleteSection(sec._id)}
                                  />
                                </div>
                              ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        {/* TERMS */}
        <div>
          <h2 className="font-bold mb-2">Terms</h2>

          <div className="flex gap-2">
            <input
              value={newTerm}
              onChange={(e) => setNewTerm(e.target.value)}
              className="flex-1 p-2 border"
              placeholder="Add Term"
            />
            <button onClick={addTerm} className="bg-blue-500 text-white px-3">
              Add
            </button>
          </div>

          <div className="mt-2 space-y-1">
            {terms.map((t) => (
              <div key={t._id} className="flex justify-between bg-gray-100 p-2">
                {t.name}
                <FaTrash onClick={() => deleteTerm(t._id)} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= SUBJECT ITEM ================= */
function SubjectItem({ subj, cls, updateSubjects }) {
  const [edit, setEdit] = useState(false);
  const [val, setVal] = useState(subj);

  return (
    <div className="flex items-center gap-1 bg-white px-2 py-1 border rounded">
      {edit ? (
        <input value={val} onChange={(e) => setVal(e.target.value)} />
      ) : (
        <span>{subj}</span>
      )}

      {edit ? (
        <button
          onClick={() => {
            updateSubjects(
              cls._id,
              cls.subjects.map((s) => (s === subj ? val : s)),
            );
            setEdit(false);
          }}
        >
          ✔
        </button>
      ) : (
        <button onClick={() => setEdit(true)}>✏</button>
      )}

      <button
        onClick={() =>
          updateSubjects(
            cls._id,
            cls.subjects.filter((s) => s !== subj),
          )
        }
      >
        ×
      </button>
    </div>
  );
}

/* ================= ADD SUBJECT ================= */
function AddSubject({ cls, updateSubjects }) {
  const [val, setVal] = useState("");

  return (
    <div className="flex gap-1">
      <input
        value={val}
        onChange={(e) => setVal(e.target.value)}
        className="border px-2"
        placeholder="Add Subject"
      />
      <button
        onClick={() => {
          if (!val.trim()) return;
          updateSubjects(cls._id, [...(cls.subjects || []), val]);
          setVal("");
        }}
      >
        +
      </button>
    </div>
  );
}
