import { useState, useEffect } from "react";
import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "./firebase";

export default function AdminDashboard() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: "",
    category: "",
    description: "",
    images: [],
  });
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    if (!loggedIn) return;
    const load = async () => {
      const snap = await getDocs(collection(db, "projects"));
      setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    };
    load();
  }, [loggedIn]);

  const handleLogin = () => {
    if (password === "YOUR_ADMIN_PASSWORD") setLoggedIn(true);
    else alert("كلمة مرور خاطئة");
  };

  const handleAddProject = async () => {
    const urls = await Promise.all(
      Array.from(newProject.images).map(async (f) => {
        const r = ref(storage, `projects/${f.name}`);
        await uploadBytes(r, f);
        return await getDownloadURL(r);
      })
    );

    await addDoc(collection(db, "projects"), {
      title: newProject.title,
      category: newProject.category,
      description: newProject.description,
      images: urls,
    });

    setNewProject({ title: "", category: "", description: "", images: [] });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("هل أنت متأكد؟")) return;
    await deleteDoc(doc(db, "projects", id));
    setProjects(projects.filter((p) => p.id !== id));
  };

  if (!loggedIn)
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#0B0B0D] text-white">
        <div className="p-8 bg-white/5 rounded-xl border border-white/10">
          <h2 className="text-2xl mb-4">تسجيل الدخول</h2>

          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="كلمة المرور"
            className="p-3 w-full text-black rounded mb-4"
          />

          <button
            className="bg-purple-600 px-6 py-2 rounded-lg"
            onClick={handleLogin}
          >
            دخول
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-white p-10">
      <h1 className="text-4xl font-bold text-center mb-10">لوحة التحكم</h1>

      <div className="grid md:grid-cols-2 gap-10">
        {/* ADD PROJECT */}
        <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl font-semibold mb-4">إضافة مشروع</h2>
          <div className="flex flex-col gap-4 text-black">
            <input
              type="text"
              placeholder="اسم المشروع"
              className="p-3 rounded"
              value={newProject.title}
              onChange={(e) =>
                setNewProject({ ...newProject, title: e.target.value })
              }
            />

            <input
              type="text"
              placeholder="التصنيف"
              className="p-3 rounded"
              value={newProject.category}
              onChange={(e) =>
                setNewProject({ ...newProject, category: e.target.value })
              }
            />

            <textarea
              placeholder="الوصف"
              className="p-3 rounded h-28"
              value={newProject.description}
              onChange={(e) =>
                setNewProject({ ...newProject, description: e.target.value })
              }
            />

            <input
              type="file"
              multiple
              className="p-3 bg-white rounded"
              onChange={(e) =>
                setNewProject({ ...newProject, images: e.target.files })
              }
            />

            <button
              className="py-3 bg-green-600 rounded text-white"
              onClick={handleAddProject}
            >
              إضافة
            </button>
          </div>
        </div>

        {/* PROJECT LIST */}
        <div className="bg-white/5 backdrop-blur-xl p-8 rounded-2xl border border-white/10">
          <h2 className="text-2xl mb-4">المشاريع</h2>

          <div className="flex flex-col gap-3">
            {projects.map((p) => (
              <div
                key={p.id}
                className="flex justify-between p-3 bg-white/10 rounded"
              >
                <span>{p.title}</span>
                <button
                  className="px-3 py-1 bg-red-600 rounded"
                  onClick={() => handleDelete(p.id)}
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
