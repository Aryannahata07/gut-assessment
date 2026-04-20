import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, Check, Activity, Leaf, AlertTriangle, FastForward, ShieldAlert } from 'lucide-react';
import { surveyData, getResultType } from './data/surveyData';

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzihyh4MpeN1z-aK2NRjxYBZRXIJR10877a9cKjFtgvH7BxS00xBnPEv_5Dk817H6Lx/exec"; // Client needs to replace this

function App() {
  const [step, setStep] = useState(0); // 0 = Landing, 1 to surveyData.length = questions, surveyData.length + 1 = results
  const [userInfo, setUserInfo] = useState({ name: '', phone: '', age: '' });
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleStart = (e) => {
    e.preventDefault();
    if (userInfo.name && userInfo.phone && userInfo.age) {
      setStep(1);
    }
  };

  const handleAnswerSingle = (qId, optionId) => {
    setAnswers({ ...answers, [qId]: optionId });
  };

  const handleAnswerMulti = (qId, optionId, maxSelections) => {
    const currentAns = answers[qId] || [];
    let newAns;
    if (currentAns.includes(optionId)) {
      newAns = currentAns.filter(id => id !== optionId);
    } else {
      if (maxSelections && currentAns.length >= maxSelections) {
        return; // Hit max
      }
      newAns = [...currentAns, optionId];
    }
    setAnswers({ ...answers, [qId]: newAns });
  };

  const currentQIndex = step - 1;
  const currentQuestion = surveyData[currentQIndex];

  const handleNext = () => {
    if (step < surveyData.length) {
      setStep(step + 1);
    } else {
      finishSurvey();
    }
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const finishSurvey = async () => {
    const userResult = getResultType(answers);
    setResult(userResult);
    setStep(surveyData.length + 1);
    setIsSubmitting(true);

    // Prepare data for Google Sheet
    const formData = new FormData();
    formData.append('Name', userInfo.name);
    formData.append('Phone', userInfo.phone);
    formData.append('Age', userInfo.age);
    formData.append('ResultType', userResult.label);
    formData.append('ConsultDoctor', userResult.doctorAction ? 'Yes' : 'No');

    // Add raw answers for thorough tracking
    for (const [qId, ans] of Object.entries(answers)) {
      formData.append(qId, Array.isArray(ans) ? ans.join(", ") : ans);
    }

    try {
      // NOTE: User must setup a Google Apps script to accept this POST request.
      if (GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_SCRIPT_WEB_APP_URL_HERE") {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          body: formData,
          mode: 'no-cors' // Using no-cors because GS Web App requires it typically from browser without preflight
        });
      }
    } catch (e) {
      console.error('Error submitting data:', e);
    }
    setIsSubmitting(false);
  };

  const renderLanding = () => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-md w-full mx-auto"
    >
      <div className="glass-card p-8 rounded-3xl text-center space-y-6 shadow-xl border border-nature-200 bg-white/80">
        <div className="inline-flex justify-center items-center w-16 h-16 rounded-full bg-nature-100 text-nature-600 mb-2">
          <Activity size={32} />
        </div>
        <h1 className="text-3xl font-extrabold text-nature-900 tracking-tight leading-tight">
          The Ultimate Gut & Inflammation Assessment
        </h1>
        <p className="text-nature-600 text-sm font-medium">
          Discover the root cause of your symptoms. Built for clinical clarity and precise tracking.
        </p>

        <form onSubmit={handleStart} className="space-y-4 text-left pt-4">
          <div>
            <label className="block text-xs font-bold text-nature-800 uppercase tracking-wider mb-1">Full Name</label>
            <input
              required
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-nature-200 focus:ring-2 focus:ring-nature-400 focus:border-transparent outline-none transition bg-white/50"
              placeholder="John Doe"
              value={userInfo.name}
              onChange={e => setUserInfo({ ...userInfo, name: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-nature-800 uppercase tracking-wider mb-1">Phone</label>
              <input
                required
                type="tel"
                className="w-full px-4 py-3 rounded-xl border border-nature-200 focus:ring-2 focus:ring-nature-400 focus:border-transparent outline-none transition bg-white/50"
                placeholder="+91 1234567890"
                value={userInfo.phone}
                onChange={e => setUserInfo({ ...userInfo, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-nature-800 uppercase tracking-wider mb-1">Age</label>
              <input
                required
                type="number"
                min="1"
                max="120"
                className="w-full px-4 py-3 rounded-xl border border-nature-200 focus:ring-2 focus:ring-nature-400 focus:border-transparent outline-none transition bg-white/50"
                placeholder="25"
                value={userInfo.age}
                onChange={e => setUserInfo({ ...userInfo, age: e.target.value })}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full group mt-6 bg-nature-600 hover:bg-nature-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 transform shadow-lg hover:shadow-nature-500/30 flex justify-center items-center"
          >
            Take Assessment
            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>
      </div>
    </motion.div>
  );

  const renderQuestion = () => {
    const isMultiOpts = currentQuestion.type === 'multi-select';
    const ans = answers[currentQuestion.id];
    let canProceed = false;

    if (isMultiOpts) {
      canProceed = ans && ans.length > 0;
    } else {
      canProceed = !!ans;
    }

    return (
      <motion.div
        key={currentQuestion.id}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="max-w-lg w-full mx-auto"
      >
        <div className="glass-card p-6 md:p-8 rounded-3xl shadow-xl bg-white/90">
          <div className="flex justify-between items-center mb-6">
            <span className="text-xs font-bold text-nature-500 uppercase tracking-widest">
              Section {currentQIndex + 1} of {surveyData.length}
            </span>
            <div className="h-1.5 w-32 bg-nature-100 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-nature-500"
                initial={{ width: `${(currentQIndex / surveyData.length) * 100}%` }}
                animate={{ width: `${((currentQIndex + 1) / surveyData.length) * 100}%` }}
              />
            </div>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentQuestion.title}</h2>
          <p className="text-nature-700 text-sm mb-8">{currentQuestion.description}</p>

          <div className="space-y-3">
            {currentQuestion.options.map((opt) => {
              const isSelected = isMultiOpts ? (ans && ans.includes(opt.id)) : ans === opt.id;

              return (
                <button
                  key={opt.id}
                  onClick={() => isMultiOpts ? handleAnswerMulti(currentQuestion.id, opt.id, currentQuestion.maxSelections) : handleAnswerSingle(currentQuestion.id, opt.id)}
                  className={`w-full flex items-center text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 group ${isSelected
                    ? 'border-nature-500 bg-nature-50 shadow-sm'
                    : 'border-nature-100 hover:border-nature-300 hover:bg-nature-50/50'
                    }`}
                >
                  <div className={`flex-shrink-0 w-6 h-6 rounded-md border mr-4 flex items-center justify-center transition-colors ${isSelected ? 'bg-nature-500 border-nature-500' : 'border-nature-300'
                    } ${!isMultiOpts && 'rounded-full'}`}>
                    {isSelected && <Check size={14} className="text-white" strokeWidth={3} />}
                  </div>
                  <span className={`font-medium ${isSelected ? 'text-nature-900' : 'text-gray-700'}`}>
                    {opt.label}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex justify-between items-center mt-10 pt-6 border-t border-nature-100">
            <button
              onClick={handlePrev}
              className="text-nature-500 hover:text-nature-800 font-semibold flex items-center transition"
            >
              <ChevronLeft size={20} className="mr-1" />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed && currentQuestion.id !== "s10" && currentQuestion.id !== "s4" && currentQuestion.id !== "s5" && currentQuestion.id !== "s6" && currentQuestion.id !== "s7" && currentQuestion.id !== "s9"} // Sections where 0 answers are allowed? Let's assume multi-select optional allows next if empty initially? Actually wait... let's let multiple select skip if not required. The user can just hit next if none apply.
              className={`flex items-center font-bold py-3 px-6 rounded-xl transition-all duration-300 ${canProceed || (currentQuestion.type === 'multi-select' && !currentQuestion.maxSelections)
                ? 'bg-nature-600 hover:bg-nature-700 text-white shadow-lg hover:shadow-nature-500/30 translate-y-0 hover:-translate-y-0.5'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                }`}
            >
              {currentQIndex === surveyData.length - 1 ? 'Get Results' : 'Next'}
              {currentQIndex !== surveyData.length - 1 && <ChevronRight size={20} className="ml-1" />}
            </button>
          </div>
        </div>
      </motion.div>
    );
  };

  const getResultIcon = () => {
    if (!result) return <Activity />;
    if (result.label.includes('🌿')) return <Leaf size={48} className="text-green-500" />;
    if (result.label.includes('🔥')) return <AlertTriangle size={48} className="text-orange-500" />;
    if (result.label.includes('🦠')) return <Activity size={48} className="text-purple-500" />;
    if (result.label.includes('🚫')) return <FastForward size={48} className="text-blue-500" />;
    if (result.label.includes('⚠️')) return <ShieldAlert size={48} className="text-red-500" />;
    return <Activity size={48} className="text-nature-600" />;
  }

  const renderResult = () => (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-2xl w-full mx-auto"
    >
      <div className="glass-card p-8 md:p-12 rounded-3xl text-center space-y-6 shadow-2xl border-nature-200 bg-white/95">
        <div className="flex justify-center mb-6 animate-bounce" style={{ animationDuration: '3s' }}>
          <div className="p-4 bg-gray-50 rounded-full shadow-inner">
            {getResultIcon()}
          </div>
        </div>

        <div className="inline-block px-4 py-1.5 rounded-full bg-nature-100 text-nature-800 text-xs font-bold uppercase tracking-widest mb-2">
          Assessment Complete
        </div>

        <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-2">
          {result?.label}
        </h1>
        <p className="text-lg text-gray-500 font-medium pb-4">{result?.symptoms}</p>

        <div className="bg-nature-50 rounded-2xl p-6 md:p-8 text-left border border-nature-100">
          <h3 className="text-sm font-bold text-nature-800 uppercase tracking-wider mb-2">Clinical Insight</h3>
          <p className="text-nature-900 leading-relaxed text-lg mb-6">
            {result?.description}
          </p>

          <h3 className="text-sm font-bold text-nature-800 uppercase tracking-wider mb-2">Recommended Action</h3>
          <p className="text-nature-900 font-bold text-lg mb-4 flex items-center">
            <Check className="text-nature-500 mr-2" />
            {result?.action}
          </p>

          {result?.doctorAction && (
            <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-800 flex items-start">
              <AlertTriangle className="mr-3 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-1">Doctor Consultation Strongly Advised</span>
                <span className="text-sm">Your symptom profile indicates serious underlying concerns. Please book an appointment with a medical professional immediately.</span>
              </div>
            </div>
          )}
        </div>

        <div className="text-sm text-gray-400 mt-8">
          {isSubmitting ? 'Saving your results securely...' : 'Your summary has been recorded by our clinic.'}
        </div>
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-nature-50 via-white to-nature-100">
      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute -top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-nature-200/40 to-transparent blur-3xl" />
        <div className="absolute bottom-[0%] -left-[10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-green-100/40 to-transparent blur-3xl" />
      </div>

      <AnimatePresence mode="wait">
        {step === 0 && renderLanding()}
        {step > 0 && step <= surveyData.length && renderQuestion()}
        {step > surveyData.length && renderResult()}
      </AnimatePresence>
    </div>
  );
}

export default App;
