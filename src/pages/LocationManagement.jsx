import React, { useEffect, useState } from "react";
import { getAllLocations, addLocation, updateLocation, deleteLocation } from "../api/location";
import { Plus, Edit2, Trash2, X, MapPin, Layers } from "lucide-react";

const LOCATION_TYPES = ["Province", "District", "Sector", "Cell", "Village"];

function LocationManagement() {
  const [locations, setLocations] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState("create");
  const [selectedLoc, setSelectedLoc] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    type: "Province",
    parentCode: "",
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchLocations();
  }, []);

  async function fetchLocations() {
    try {
      const res = await getAllLocations();
      setLocations(res.data);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  }

  const getParentType = (currentType) => {
    const index = LOCATION_TYPES.indexOf(currentType);
    return index > 0 ? LOCATION_TYPES[index - 1] : null;
  };

  const getParentOptions = () => {
    const parentType = getParentType(formData.type);
    if (!parentType) return [];
    return locations.filter((loc) => loc.type === parentType);
  };

  const getParentNameByCode = (code) => {
    const parent = locations.find((l) => l.code === code);
    return parent ? parent.name : "N/A";
  };

  const handleOpenModal = (type, loc = null) => {
    setModalType(type);
    setSelectedLoc(loc);
    if (type === "edit" && loc) {
      setFormData({
        name: loc.name,
        code: loc.code,
        type: loc.type,
        parentCode: loc.parentCode || "",
      });
    } else {
      setFormData({ name: "", code: "", type: "Province", parentCode: "" });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Ensure parentCode is null for Province
    const dataToSave = { ...formData };
    if (dataToSave.type === "Province") {
      dataToSave.parentCode = null;
    }

    try {
      if (modalType === "create") {
        await addLocation(dataToSave);
      } else {
        await updateLocation(selectedLoc.id, dataToSave);
      }
      setIsModalOpen(false);
      fetchLocations();
    } catch (error) {
      alert("Action failed: " + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this location?")) {
      try {
        await deleteLocation(id);
        fetchLocations();
      } catch (error) {
        alert("Delete failed: " + (error.response?.data?.message || error.message));
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <header className="max-w-6xl mx-auto flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 tracking-tight">Location Management</h1>
          <p className="text-slate-500 mt-1">Configure hierarchical geographic locations</p>
        </div>
        <button
          onClick={() => handleOpenModal("create")}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-md hover:shadow-lg active:scale-95"
        >
          <Plus size={18} />
          Add Location
        </button>
      </header>

      <div className="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-200">
              <th className="py-4 px-6 text-sm font-semibold text-slate-600 uppercase tracking-wider">Name</th>
              <th className="py-4 px-6 text-sm font-semibold text-slate-600 uppercase tracking-wider">Code</th>
              <th className="py-4 px-6 text-sm font-semibold text-slate-600 uppercase tracking-wider">Type</th>
              <th className="py-4 px-6 text-sm font-semibold text-slate-600 uppercase tracking-wider">Parent</th>
              <th className="py-4 px-6 text-sm font-semibold text-slate-600 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {locations.length > 0 ? (
              locations.map((loc) => (
                <tr key={loc.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="py-4 px-6 text-slate-700 font-medium">{loc.name}</td>
                  <td className="py-4 px-6">
                    <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-mono">{loc.code}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      loc.type === "Province" ? "bg-purple-100 text-purple-700" :
                      loc.type === "District" ? "bg-blue-100 text-blue-700" :
                      "bg-emerald-100 text-emerald-700"
                    }`}>
                      {loc.type}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-slate-500">
                    {loc.type === "Province" ? (
                      <span className="text-slate-300 italic text-sm">No Parent</span>
                    ) : (
                      getParentNameByCode(loc.parentCode)
                    )}
                  </td>
                  <td className="py-4 px-6 text-right space-x-2">
                    <button
                      onClick={() => handleOpenModal("edit", loc)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                    >
                      <Edit2 size={18} />
                    </button>
                    <button
                      onClick={() => handleDelete(loc.id)}
                      className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="py-12 text-center text-slate-400 italic">No locations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setIsModalOpen(false)}
          ></div>
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 p-8 transform transition-all">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                {modalType === "create" ? "Add New Location" : "Edit Location"}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 hover:bg-slate-100 rounded-lg text-slate-400"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Location Name</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. Kigali City"
                  className="input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Location Code</label>
                <input
                  required
                  type="text"
                  placeholder="e.g. PV01"
                  className="input"
                  value={formData.code}
                  onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Type</label>
                <select
                  className="input"
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value, parentCode: "" })}
                >
                  {LOCATION_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {formData.type !== "Province" && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                  <label className="text-sm font-medium text-slate-700">
                    Parent {getParentType(formData.type)}
                  </label>
                  <select
                    required
                    className="input"
                    value={formData.parentCode}
                    onChange={(e) => setFormData({ ...formData, parentCode: e.target.value })}
                  >
                    <option value="">Select Parent {getParentType(formData.type)}</option>
                    {getParentOptions().map((parent) => (
                      <option key={parent.code} value={parent.code}>
                        {parent.name} ({parent.code})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold rounded-xl"
                >
                  Cancel
                </button>
                <button
                  disabled={loading}
                  type="submit"
                  className="flex-1 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-md disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Keep Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default LocationManagement;
