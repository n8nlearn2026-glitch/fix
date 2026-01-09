
import React, { useState } from 'react';
import { STRINGS } from '../constants';
import { Task, Employee } from '../types';
import { PlusCircle, ClipboardList, MapPin, Building2, User, Phone, Trash2, Users, Ruler, CheckCircle2, ImageIcon, UserCheck, Send, Check } from 'lucide-react';

interface Props {
  tasks: Task[];
  onAddTask: (task: Omit<Task, 'id' | 'status' | 'createdAt'>) => void;
  lang: 'ar' | 'en';
  employees: Employee[];
  onUpdateEmployees: (employees: Employee[]) => void;
}

const AdminDashboard: React.FC<Props> = ({ tasks, onAddTask, lang, employees, onUpdateEmployees }) => {
  const t = STRINGS[lang];
  const [activeTab, setActiveTab] = useState<'NEW_TASK' | 'PENDING' | 'RESULTS' | 'DIRECTORY'>('NEW_TASK');

  const pendingTasks = tasks.filter(task => task.status === 'pending');
  const completedTasks = tasks.filter(task => task.status === 'completed');

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* تبويبات التنقل */}
      <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-zinc-800 shadow-xl overflow-x-auto no-scrollbar backdrop-blur-md">
        {[
          { id: 'NEW_TASK', label: lang === 'ar' ? 'إسناد' : 'Assign', icon: PlusCircle },
          { id: 'PENDING', label: lang === 'ar' ? 'الحالية' : 'Pending', icon: ClipboardList, badge: pendingTasks.length },
          { id: 'RESULTS', label: lang === 'ar' ? 'النتائج' : 'Results', icon: CheckCircle2, badge: completedTasks.length },
          { id: 'DIRECTORY', label: lang === 'ar' ? 'الدليل' : 'Staff', icon: Users }
        ].map(tab => (
          <button 
            key={tab.id} 
            onClick={() => setActiveTab(tab.id as any)} 
            className={`flex-1 min-w-[80px] py-3.5 rounded-xl font-bold transition flex flex-col items-center gap-1.5 relative ${activeTab === tab.id ? 'bg-orange-600 text-white shadow-lg' : 'text-zinc-500 hover:text-zinc-200'}`}
          >
            <tab.icon size={20} />
            <span className="text-[10px] uppercase tracking-wider">{tab.label}</span>
            {tab.badge !== undefined && tab.badge > 0 && (
              <span className={`absolute top-1 right-1 text-[10px] px-1.5 py-0.5 rounded-md font-black ${activeTab === tab.id ? 'bg-white text-orange-600' : 'bg-orange-600 text-white'}`}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {activeTab === 'NEW_TASK' && (
        <section className="bg-zinc-900 rounded-[2.5rem] p-8 border border-zinc-800 shadow-2xl animate-fadeIn">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <div className="bg-orange-600/20 p-2 rounded-lg text-orange-500"><PlusCircle size={22} /></div>
            {lang === 'ar' ? 'إسناد مهمة جديدة' : 'Assign New Task'}
          </h3>
          <form onSubmit={(e) => {
            e.preventDefault();
            const fd = new FormData(e.currentTarget);
            onAddTask({
              companyName: fd.get('company') as string,
              shopName: fd.get('shop') as string,
              shopPhone: fd.get('shopphone') as string,
              employeeName: fd.get('empname') as string,
              employeePhone: fd.get('empphone') as string,
              location: fd.get('loc') as string,
              taskDescription: fd.get('desc') as string
            });
            setActiveTab('PENDING');
          }} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.companyName}</label>
              <input name="company" defaultValue="مؤسسة نوح" className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition shadow-inner" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.shopName}</label>
                <input required name="shop" className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" placeholder="..." />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.shopPhone}</label>
                <input required name="shopphone" className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" placeholder="05XXXXXXXX" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.employeeName}</label>
                <select required name="empname" onChange={(e) => {
                  const emp = employees.find(x => x.name === e.target.value);
                  const phoneInput = (document.getElementsByName('empphone')[0] as HTMLInputElement);
                  if (phoneInput) phoneInput.value = emp?.phone || '';
                }} className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition">
                  <option value="">{lang === 'ar' ? 'اختر موظفاً' : 'Select Employee'}</option>
                  {employees.map(e => <option key={e.id} value={e.name}>{e.name}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.employeePhone}</label>
                <input required name="empphone" className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" readOnly placeholder="..." />
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.location}</label>
              <input required name="loc" className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" placeholder="https://..." />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.taskDescription}</label>
              <textarea required name="desc" className="w-full bg-black border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" rows={3} placeholder="..." />
            </div>
            <button type="submit" className="w-full bg-orange-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-orange-600/20 hover:bg-orange-500 transition mt-4">
              {t.submitTask}
            </button>
          </form>
        </section>
      )}

      {activeTab === 'PENDING' && (
        <section className="space-y-6 animate-fadeIn">
          <h3 className="text-xl font-bold text-white px-2 flex items-center gap-2">
            <ClipboardList className="text-orange-500" /> {t.pendingTasks}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pendingTasks.map(task => (
              <div key={task.id} className="bg-zinc-900 border border-zinc-800 p-6 rounded-3xl shadow-xl border-r-8 border-r-orange-600">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-white text-xl">{task.shopName}</h4>
                    <p className="text-xs text-orange-400 font-bold mt-1 uppercase">{task.employeeName}</p>
                  </div>
                  <span className="text-[10px] bg-orange-500/10 text-orange-500 px-2 py-1 rounded-lg font-bold">قيد العمل</span>
                </div>
                <div className="text-zinc-400 text-sm leading-relaxed line-clamp-2 bg-black/40 p-3 rounded-xl">
                  {task.taskDescription}
                </div>
              </div>
            ))}
            {pendingTasks.length === 0 && (
              <div className="col-span-full py-20 text-center bg-zinc-900/30 rounded-3xl border-2 border-dashed border-zinc-800/50">
                <p className="text-zinc-600 font-bold">لا توجد مهام قيد التنفيذ حالياً</p>
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === 'RESULTS' && (
        <section className="space-y-6 animate-fadeIn">
          <h3 className="text-xl font-bold text-white px-2 flex items-center gap-2">
            <CheckCircle2 className="text-green-500" /> {lang === 'ar' ? 'سجل الإنجاز' : 'Results Log'}
          </h3>
          <div className="space-y-6">
            {completedTasks.map(task => (
              <div key={task.id} className="bg-zinc-900 border border-zinc-800 rounded-[2rem] overflow-hidden border-r-[12px] border-r-green-600 shadow-2xl">
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="text-2xl font-bold text-white mb-1">{task.shopName}</h4>
                      <p className="text-xs text-orange-400 font-bold uppercase flex items-center gap-2">
                        <User size={14} /> {task.employeeName} • {new Date(task.completedAt || '').toLocaleDateString()}
                      </p>
                    </div>
                    <div className="bg-green-600 text-white p-2.5 rounded-xl shadow-lg"><Check size={24} /></div>
                  </div>
                  
                  {task.measurements && (
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="bg-black/60 p-4 rounded-2xl text-center border border-zinc-800/50">
                        <p className="text-[9px] text-zinc-500 uppercase font-bold mb-1">{t.length}</p>
                        <p className="font-bold text-white text-lg">{task.measurements.length}</p>
                      </div>
                      <div className="bg-black/60 p-4 rounded-2xl text-center border border-zinc-800/50">
                        <p className="text-[9px] text-zinc-500 uppercase font-bold mb-1">{t.width}</p>
                        <p className="font-bold text-white text-lg">{task.measurements.width}</p>
                      </div>
                      <div className="bg-black/60 p-4 rounded-2xl text-center border border-zinc-800/50">
                        <p className="text-[9px] text-zinc-500 uppercase font-bold mb-1">{t.depth}</p>
                        <p className="font-bold text-white text-lg">{task.measurements.depth}</p>
                      </div>
                    </div>
                  )}

                  {task.measurements?.sitePhoto && (
                    <div className="mb-6 rounded-2xl overflow-hidden border-2 border-zinc-800 bg-black">
                      <img src={task.measurements.sitePhoto} className="w-full h-56 object-cover" alt="Site" />
                    </div>
                  )}

                  <div className="bg-black/40 p-4 rounded-2xl border border-zinc-800/50">
                    <p className="text-[10px] text-orange-400 font-bold uppercase mb-2">العمل المنجز وملاحظات:</p>
                    <p className="text-zinc-300 text-sm leading-relaxed">{task.measurements?.workType || '---'}</p>
                    {task.measurements?.notes && <p className="text-zinc-500 text-xs mt-2 italic">"{task.measurements.notes}"</p>}
                  </div>
                </div>
              </div>
            ))}
            {completedTasks.length === 0 && (
              <div className="py-20 text-center bg-zinc-900/30 rounded-3xl border-2 border-dashed border-zinc-800/50">
                <p className="text-zinc-600 font-bold">لا توجد نتائج مسجلة حالياً</p>
              </div>
            )}
          </div>
        </section>
      )}

      {activeTab === 'DIRECTORY' && (
        <section className="bg-zinc-900 rounded-[2.5rem] p-8 border border-zinc-800 animate-fadeIn">
          <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-3">
            <UserCheck className="text-orange-500" /> {t.directory}
          </h3>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-black/40 p-6 rounded-3xl border border-zinc-800">
              <input id="new-emp-name" className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" placeholder={t.employeeName} />
              <input id="new-emp-phone" className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-white outline-none focus:border-orange-500 transition" placeholder={t.employeePhone} />
              <button onClick={() => {
                const n = document.getElementById('new-emp-name') as HTMLInputElement;
                const p = document.getElementById('new-emp-phone') as HTMLInputElement;
                if (n.value && p.value) {
                  onUpdateEmployees([...employees, { id: Date.now().toString(), name: n.value, phone: p.value }]);
                  n.value = ''; p.value = '';
                }
              }} className="md:col-span-2 bg-orange-600 text-white py-4 rounded-xl font-bold hover:bg-orange-500 transition">
                {t.addEmployee}
              </button>
            </div>
            <div className="space-y-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
              {employees.map(e => (
                <div key={e.id} className="bg-zinc-800/30 p-5 rounded-2xl flex justify-between items-center border border-zinc-800 hover:border-zinc-700 transition">
                  <div>
                    <p className="font-bold text-white text-lg">{e.name}</p>
                    <p className="text-sm text-zinc-500 font-mono">{e.phone}</p>
                  </div>
                  <button onClick={() => onUpdateEmployees(employees.filter(x => x.id !== e.id))} className="text-zinc-600 hover:text-red-500 p-2 transition">
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default AdminDashboard;
