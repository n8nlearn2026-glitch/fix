
import React, { useRef, useState } from 'react';
import { STRINGS } from '../constants';
import { Task, MeasurementData } from '../types';
import { MessageCircle, Camera, CheckCircle2, MapPin, Send, Ruler, X, ClipboardList, Check, Info } from 'lucide-react';

interface Props {
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  lang: 'ar' | 'en';
}

const EmployeeDashboard: React.FC<Props> = ({ tasks, onUpdateTask, lang }) => {
  const t = STRINGS[lang];
  const sitePhotoRef = useRef<HTMLInputElement>(null);
  const [showMeasurements, setShowMeasurements] = useState<string | null>(null);
  const [measurementForm, setMeasurementForm] = useState<MeasurementData>({
    workType: '', length: '', width: '', depth: '', notes: '', sitePhoto: '', finalNotes: ''
  });

  const handleFinalSubmit = (task: Task) => {
    const hasData = task.measurements && (task.measurements.length || task.measurements.sitePhoto);
    if (!hasData) {
      alert(lang === 'ar' ? 'يرجى إضافة القياسات أولاً' : 'Please add measurements first');
      return;
    }

    if (window.confirm(lang === 'ar' ? 'هل تود إرسال التقرير النهائي للإدارة؟' : 'Send final report to Admin?')) {
      onUpdateTask(task.id, { 
        status: 'completed', 
        completedAt: new Date().toISOString()
      });

      const text = `
*مؤسسة نوح - تقرير إنجاز*
--------------------------
🏬 المحل: ${task.shopName}
👷 الموظف: ${task.employeeName}
--------------------------
📏 القياسات:
- الطول: ${task.measurements?.length || '-'}
- العرض: ${task.measurements?.width || '-'}
- العمق: ${task.measurements?.depth || '-'}
🛠️ العمل: ${task.measurements?.workType || '-'}
--------------------------
تم الانتهاء بنجاح ✅
      `.trim();
      
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
    }
  };

  const pendingTasks = tasks.filter(t => t.status === 'pending');
  const inputClasses = "w-full px-4 py-4 bg-black border border-zinc-800 rounded-2xl text-white outline-none focus:ring-2 focus:ring-orange-600 transition shadow-inner";

  return (
    <div className="space-y-6 pb-12 animate-fadeIn">
      {/* نافذة القياسات */}
      {showMeasurements && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 overflow-hidden">
          <div className="bg-zinc-900 w-full max-w-2xl rounded-[2.5rem] border border-zinc-800 flex flex-col max-h-full shadow-2xl">
            <div className="p-8 border-b border-zinc-800 flex justify-between items-center bg-zinc-900/50">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <Ruler className="text-orange-500" /> {t.measurements}
              </h3>
              <button onClick={() => setShowMeasurements(null)} className="text-zinc-500 p-2 bg-zinc-800/50 rounded-full hover:text-white transition">
                <X size={24} />
              </button>
            </div>
            
            <div className="p-8 overflow-y-auto space-y-6 custom-scrollbar flex-1">
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.length}</label>
                  <input type="text" className={inputClasses} value={measurementForm.length} onChange={e => setMeasurementForm({...measurementForm, length: e.target.value})} placeholder="0.00" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.width}</label>
                  <input type="text" className={inputClasses} value={measurementForm.width} onChange={e => setMeasurementForm({...measurementForm, width: e.target.value})} placeholder="0.00" />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.depth}</label>
                  <input type="text" className={inputClasses} value={measurementForm.depth} onChange={e => setMeasurementForm({...measurementForm, depth: e.target.value})} placeholder="0.00" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.sitePhoto}</label>
                <div onClick={() => sitePhotoRef.current?.click()} className="w-full h-48 border-2 border-dashed border-zinc-800 rounded-3xl flex flex-col items-center justify-center bg-black cursor-pointer overflow-hidden group hover:border-orange-600 transition">
                  {measurementForm.sitePhoto ? (
                    <img src={measurementForm.sitePhoto} className="w-full h-full object-contain" alt="Site" />
                  ) : (
                    <div className="text-center">
                      <Camera className="text-zinc-700 group-hover:text-orange-500 transition mb-2 mx-auto" size={48} />
                      <p className="text-xs font-bold text-zinc-600">{t.openCamera}</p>
                    </div>
                  )}
                </div>
                <input type="file" accept="image/*" capture="environment" ref={sitePhotoRef} className="hidden" onChange={e => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => setMeasurementForm(prev => ({ ...prev, sitePhoto: reader.result as string }));
                    reader.readAsDataURL(file);
                  }
                }} />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.workType}</label>
                <input type="text" className={inputClasses} value={measurementForm.workType} onChange={e => setMeasurementForm({...measurementForm, workType: e.target.value})} placeholder="..." />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-500 uppercase px-2">{t.notes}</label>
                <textarea rows={2} className={inputClasses} value={measurementForm.notes} onChange={e => setMeasurementForm({...measurementForm, notes: e.target.value})} placeholder="..." />
              </div>
            </div>

            <div className="p-8 border-t border-zinc-800">
              <button onClick={() => { if(showMeasurements) { onUpdateTask(showMeasurements, { measurements: {...measurementForm} }); setShowMeasurements(null); } }} className="w-full bg-orange-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-orange-600/20 hover:bg-orange-500 transition">
                حفظ القياسات في المهمة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* قائمة المهام */}
      {pendingTasks.map(task => {
        const hasData = task.measurements && (task.measurements.length || task.measurements.sitePhoto);
        return (
          <div key={task.id} className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] shadow-2xl overflow-hidden border-r-[12px] border-r-orange-600 hover:scale-[1.01] transition-all duration-300">
            <div className="p-8">
              <div className="mb-6 flex justify-between items-start">
                <div>
                  <h4 className="text-3xl font-bold text-white mb-1">{task.shopName}</h4>
                  <p className="text-orange-500 font-bold text-[10px] uppercase tracking-widest bg-orange-600/10 px-2 py-0.5 rounded-md inline-block">
                    {task.companyName}
                  </p>
                </div>
                <div className="bg-black/50 p-3 rounded-2xl text-orange-600 border border-orange-950/30">
                  <ClipboardList size={28} />
                </div>
              </div>

              <div className="bg-black/60 p-6 rounded-[2rem] border border-zinc-800/50 mb-8">
                <p className="text-[10px] font-bold text-zinc-600 mb-2 uppercase tracking-widest flex items-center gap-2">
                  <Info size={14} className="text-orange-600" /> العمل المطلوب
                </p>
                <p className="text-zinc-200 font-bold leading-relaxed">{task.taskDescription}</p>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-8">
                <button onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent('بدأت العمل على محل: ' + task.shopName)}`, '_blank')} className="flex flex-col items-center justify-center p-5 bg-black/40 text-green-500 rounded-[2rem] border border-zinc-800 hover:bg-green-600/10 transition group">
                  <MessageCircle size={32} className="group-hover:scale-110 transition" />
                  <span className="text-[10px] font-bold mt-2">واتساب</span>
                </button>
                <button onClick={() => { setShowMeasurements(task.id); setMeasurementForm(task.measurements || {workType: '', length: '', width: '', depth: '', notes: '', sitePhoto: '', finalNotes: ''}); }} className="flex flex-col items-center justify-center p-5 bg-black/40 text-orange-500 rounded-[2rem] border border-zinc-800 hover:bg-orange-600/10 transition group">
                  <Ruler size={32} className="group-hover:scale-110 transition" />
                  <span className="text-[10px] font-bold mt-2">القياسات</span>
                </button>
                <button onClick={() => window.open(task.location, '_blank')} className="flex flex-col items-center justify-center p-5 bg-black/40 text-amber-500 rounded-[2rem] border border-zinc-800 hover:bg-amber-600/10 transition group">
                  <MapPin size={32} className="group-hover:scale-110 transition" />
                  <span className="text-[10px] font-bold mt-2">الموقع</span>
                </button>
              </div>

              {hasData ? (
                <button onClick={() => handleFinalSubmit(task)} className="w-full bg-green-600 text-white py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-4 animate-pulse-subtle shadow-xl shadow-green-900/20">
                  <Send size={32} /> إرسال التقرير النهائي للإدارة
                </button>
              ) : (
                <button onClick={() => { setShowMeasurements(task.id); setMeasurementForm(task.measurements || {workType: '', length: '', width: '', depth: '', notes: '', sitePhoto: '', finalNotes: ''}); }} className="w-full bg-orange-600 text-white py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-4 shadow-xl shadow-orange-900/20">
                   <Ruler size={32} /> إضافة القياسات المطلوبة
                </button>
              )}
            </div>
          </div>
        );
      })}

      {pendingTasks.length === 0 && (
        <div className="py-32 text-center bg-zinc-900 rounded-[3rem] border-2 border-dashed border-zinc-800/50">
          <CheckCircle2 size={64} className="text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-600 font-bold text-lg">لا توجد مهام حالية في قائمتك</p>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;
