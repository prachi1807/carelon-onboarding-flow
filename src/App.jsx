import React, { useState, useEffect } from 'react';
import { 
  Building2, User, Search, CheckCircle2, Clock, AlertCircle, 
  ChevronRight, Activity, ShieldCheck, FileText, BriefcaseMedical, 
  LayoutDashboard, LogOut, UploadCloud, FileCheck, Sparkles, Scale, Bot, Edit3, FileSignature
} from 'lucide-react';

export default function App() {
  // Global State for Persona toggling
  const [activePersona, setActivePersona] = useState('provider'); // 'provider' | 'admin'
  
  // Provider Login State
  const [loginType, setLoginType] = useState(null); // 'npi' | 'tin'
  const [loginId, setLoginId] = useState('');
  
  // --- NEW: Context for the demo ---
  const [demoContext, setDemoContext] = useState('npi'); // Tracks if we are running the NPI or TIN demo
  const entityName = demoContext === 'npi' ? 'Dr. Sarah Jenkins' : 'Texas Heart Institute';
  const entitySub = demoContext === 'npi' ? 'Cardiology • NPI: 1234567890' : 'Master Facility • TIN: 987654321';

  // Advanced Global State Machine
  // States: INTAKE -> MEDICAL_REVIEW -> CONTRACT_GENERATION -> PROVIDER_REVIEW -> ADMIN_REDLINE_REVIEW -> PENDING_SIGNATURE -> ACTIVE
  const [appState, setAppState] = useState('INTAKE'); 
  const [rosterUploaded, setRosterUploaded] = useState(false);

  const getEta = () => {
    switch(appState) {
      case 'INTAKE': return '14 Days';
      case 'MEDICAL_REVIEW': return '12 Days';
      case 'CONTRACT_GENERATION': return '10 Days';
      case 'PROVIDER_REVIEW': return '7 Days (Action Req)';
      case 'ADMIN_REDLINE_REVIEW': return '5 Days';
      case 'PENDING_SIGNATURE': return '1 Day (Action Req)';
      case 'ACTIVE': return 'Active';
      default: return '14 Days';
    }
  };

  const getStepIndex = () => {
    if (['INTAKE'].includes(appState)) return 0;
    if (['MEDICAL_REVIEW', 'CONTRACT_GENERATION'].includes(appState)) return 1;
    if (['PROVIDER_REVIEW', 'ADMIN_REDLINE_REVIEW', 'PENDING_SIGNATURE'].includes(appState)) return 2;
    if (['ACTIVE'].includes(appState)) return 3;
    return 0;
  };

  // --- NAVIGATION COMPONENT ---
  const renderNav = () => (
    <nav className="bg-slate-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => {setLoginType(null); setLoginId('');}}>
            <Activity className="h-7 w-7 text-blue-400" />
            <span className="font-bold text-xl tracking-tight">Carelon <span className="font-light text-slate-300">Network</span></span>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => setActivePersona('provider')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activePersona === 'provider' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              <User className="inline-block w-4 h-4 mr-2 mb-1" />
              Provider Persona
            </button>
            <button 
              onClick={() => setActivePersona('admin')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activePersona === 'admin' ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              <LayoutDashboard className="inline-block w-4 h-4 mr-2 mb-1" />
              Internal Admin
            </button>
          </div>
        </div>
      </div>
    </nav>
  );

  // --- PROVIDER: LOGIN VIEW ---
  const renderProviderLogin = () => (
    <div className="max-w-4xl mx-auto mt-16 px-4">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Provider Onboarding Portal</h1>
        <p className="text-lg text-slate-600">Select your entity type to begin the enrollment process.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* NPI Login Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:border-blue-400 transition-colors">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <User size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Individual Practitioner</h2>
          <p className="text-sm text-slate-500 mb-6">Log in with your 10-digit National Provider Identifier (NPI). Use 1234567890 as dummy.</p>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="e.g. 1234567890" 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
            />
            <button 
              onClick={() => { setLoginType('npi'); setDemoContext('npi'); setAppState('INTAKE'); }}
              className="w-full bg-slate-900 text-white py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors"
            >
              Login as NPI
            </button>
          </div>
        </div>

        {/* TIN Login Card */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 hover:border-blue-400 transition-colors">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-6">
            <Building2 size={24} />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Group Practice / Facility</h2>
          <p className="text-sm text-slate-500 mb-6">Log in with your corporate Tax Identification Number (TIN). Use 1234567890 as dummy.</p>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="e.g. 987654321" 
              className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <button 
              onClick={() => { setLoginType('tin'); setDemoContext('tin'); setAppState('INTAKE'); setRosterUploaded(false); }}
              className="w-full bg-slate-900 text-white py-2 rounded-lg font-medium hover:bg-slate-800 transition-colors"
            >
              Login as TIN
            </button>
          </div>
        </div>

      </div>
    </div>
  );

  // --- PROVIDER: UNIFIED DASHBOARD ---
  const renderProviderDashboard = () => {
    const stepIdx = getStepIndex();
    return (
      <div className="max-w-5xl mx-auto mt-8 px-4 space-y-6">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{entityName}</h1>
            <p className="text-slate-500">{entitySub}</p>
          </div>
          <button onClick={() => setLoginType(null)} className="text-sm text-slate-500 hover:text-slate-900 flex items-center">
            <LogOut className="w-4 h-4 mr-1" /> Switch Account
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* ETA Widget */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-lg col-span-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-slate-300 mb-4 text-sm font-medium uppercase tracking-wider">
                <Clock className="w-4 h-4" />
                <span>Predictive Activation ETA</span>
              </div>
              <h3 className={`text-3xl font-bold mb-2 ${appState === 'ACTIVE' ? 'text-green-400' : 'text-blue-400'}`}>{getEta()}</h3>
            </div>
            <div className="mt-6 bg-white/10 rounded-lg p-4 text-sm text-slate-200 border border-white/10">
              {appState === 'INTAKE' && "Awaiting profile data or roster synchronization."}
              {appState === 'MEDICAL_REVIEW' && "In review with Carelon Internal Committee."}
              {appState === 'CONTRACT_GENERATION' && "Verification approved. Awaiting contract drafting."}
              {appState === 'PROVIDER_REVIEW' && "Contract generated. Awaiting your review."}
              {appState === 'ADMIN_REDLINE_REVIEW' && "Redlines uploaded. Carelon Legal is reviewing."}
              {appState === 'PENDING_SIGNATURE' && "Final contract approved. Please execute."}
              {appState === 'ACTIVE' && "Your profile is fully active in the Carelon system."}
            </div>
          </div>

          {/* Main Status Area */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 col-span-1 md:col-span-2">
            <h3 className="text-lg font-bold text-slate-900 mb-8">Onboarding Pipeline</h3>
            
            {/* Progress Stepper */}
            <div className="relative mb-12">
              <div className="absolute top-5 left-8 right-8 h-1 bg-slate-100 rounded-full">
                <div className="absolute top-0 left-0 h-full bg-blue-500 rounded-full transition-all duration-700" style={{ width: `${(stepIdx / 3) * 100}%` }}></div>
              </div>
              <div className="relative flex justify-between">
                {['Data Intake', 'Internal Review', 'Contracting', 'Active'].map((label, idx) => {
                  const stepIcons = [ShieldCheck, Activity, FileText, CheckCircle2];
                  const Icon = stepIcons[idx];
                  
                  let stateClass = "bg-slate-100 text-slate-400 border-slate-200"; // pending
                  if (stepIdx > idx || appState === 'ACTIVE') {
                    stateClass = "bg-blue-600 text-white ring-4 ring-white shadow-md border-blue-600"; // completed
                  } else if (stepIdx === idx) {
                    stateClass = "bg-blue-600 text-white ring-4 ring-blue-100 shadow-md border-blue-600 animate-pulse"; // current
                  }

                  return (
                    <div key={idx} className="flex flex-col items-center relative z-10 w-24">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 border ${stateClass}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-slate-900 text-center">{label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Dynamic Action Area based on App State */}
            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
              
              {appState === 'INTAKE' && demoContext === 'npi' && (
                <div className="text-center py-4">
                  <h4 className="font-bold text-slate-900 mb-2">Step 1: Authenticate Identity</h4>
                  <p className="text-sm text-slate-600 mb-6">Import your verified primary source credentials directly from CAQH to bypass manual data entry.</p>
                  <button 
                    onClick={() => setAppState('MEDICAL_REVIEW')}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center mx-auto"
                  >
                    <ShieldCheck className="w-5 h-5 mr-2" /> Sync CAQH Profile
                  </button>
                </div>
              )}

              {appState === 'INTAKE' && demoContext === 'tin' && !rosterUploaded && (
                <div className="bg-white border-2 border-dashed border-slate-300 rounded-2xl p-10 text-center hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => setRosterUploaded(true)}>
                  <UploadCloud className="w-12 h-12 text-blue-500 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-slate-900">Upload Bulk Provider Roster</h3>
                  <p className="text-slate-500 text-sm mt-2 max-w-md mx-auto">
                    Drag and drop your CSV file containing your practitioners' NPIs. We will automatically spawn background verifications.
                  </p>
                  <div className="mt-6 inline-flex bg-blue-600 text-white px-6 py-2 rounded-lg text-sm font-medium">
                    Browse Files (Click to Simulate)
                  </div>
                </div>
              )}

              {appState === 'INTAKE' && demoContext === 'tin' && rosterUploaded && (
                <div>
                  <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden mb-6">
                    <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-green-50">
                      <div className="flex items-center text-green-800">
                        <CheckCircle2 className="w-5 h-5 mr-2 text-green-600" />
                        <span className="font-bold">Roster Processed Successfully</span>
                      </div>
                      <span className="text-sm font-medium text-green-700">4 Providers Imported</span>
                    </div>
                    <div className="overflow-x-auto max-h-48">
                      <table className="w-full text-left text-sm text-slate-600">
                        <thead className="bg-slate-50 text-slate-900 font-medium border-b border-slate-200 sticky top-0">
                          <tr>
                            <th className="px-4 py-3">NPI Number</th>
                            <th className="px-4 py-3">Provider Name</th>
                            <th className="px-4 py-3">Verification</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {[
                            { npi: '1029384756', name: 'Dr. Alan Grant', stat: 'Verified API' },
                            { npi: '5647382910', name: 'Dr. Ellie Sattler', stat: 'Verified API' },
                            { npi: '9988776655', name: 'Dr. Ian Malcolm', stat: 'Pending Review' },
                            { npi: '1122334455', name: 'Dr. John Hammond', stat: 'Verified API' }
                          ].map((doc, idx) => (
                            <tr key={idx} className="hover:bg-slate-50">
                              <td className="px-4 py-3 font-mono">{doc.npi}</td>
                              <td className="px-4 py-3 font-medium text-slate-900">{doc.name}</td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded text-xs font-bold ${doc.stat === 'Verified API' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                                  {doc.stat}
                               </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  <div className="flex justify-end">
                    <button 
                      onClick={() => setAppState('MEDICAL_REVIEW')}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg font-medium transition-colors flex items-center shadow-sm"
                    >
                      Submit for Master Contracting <ChevronRight className="w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              )}

              {['MEDICAL_REVIEW', 'CONTRACT_GENERATION'].includes(appState) && (
                <div className="flex items-start space-x-4 text-slate-700">
                  <div className="bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Step 2: Internal Processing</h4>
                    <p className="text-sm text-slate-600 mt-1">Your application is currently under review by Carelon staff. You will be notified when your contract is ready.</p>
                    <p className="text-xs font-bold text-blue-600 mt-3 flex items-center">
                      <ChevronRight className="w-4 h-4 mr-1" /> Switch to Admin Persona to progress.
                    </p>
                  </div>
                </div>
              )}

              {appState === 'PROVIDER_REVIEW' && (
                <div className="space-y-4">
                  <div className="flex items-center space-x-3 mb-2">
                    <FileText className="w-6 h-6 text-blue-600" />
                    <h4 className="font-bold text-slate-900 text-lg">
                      {demoContext === 'tin' ? 'Master Group Contract Issued' : 'Standard Contract Issued'}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-600">Carelon has drafted your network agreement. You may execute it as-is, or upload a redlined version with your proposed modifications.</p>
                  <div className="flex space-x-4 mt-4">
                    <button 
                      onClick={() => setAppState('ADMIN_REDLINE_REVIEW')}
                      className="flex-1 bg-white border-2 border-slate-300 text-slate-700 py-3 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors font-medium flex items-center justify-center"
                    >
                      <UploadCloud className="w-5 h-5 mr-2" /> Upload Redlines
                    </button>
                    <button 
                      onClick={() => setAppState('ACTIVE')}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition-colors font-medium flex items-center justify-center"
                    >
                      <FileSignature className="w-5 h-5 mr-2" /> Execute Standard
                    </button>
                  </div>
                </div>
              )}

              {appState === 'ADMIN_REDLINE_REVIEW' && (
                <div className="flex items-start space-x-4 text-slate-700">
                  <div className="bg-purple-100 p-2 rounded-full text-purple-600 shrink-0">
                    <Edit3 className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">Redlines Under Review</h4>
                    <p className="text-sm text-slate-600 mt-1">Your modified contract has been submitted. It is currently being analyzed by Carelon's Legal AI and compliance team.</p>
                    <p className="text-xs font-bold text-purple-600 mt-3 flex items-center">
                      <ChevronRight className="w-4 h-4 mr-1" /> Switch to Admin Persona to approve redlines.
                    </p>
                  </div>
                </div>
              )}

              {appState === 'PENDING_SIGNATURE' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-5 flex items-start space-x-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-green-900 text-lg mb-1">Contract Approved</h4>
                    <p className="text-sm text-green-800 mb-4">Good news! Carelon Legal has accepted your redline modifications. The final contract is ready for execution.</p>
                    <button 
                      onClick={() => setAppState('ACTIVE')}
                      className="bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow-sm hover:bg-green-700 transition-colors"
                    >
                      Execute Final Contract
                    </button>
                  </div>
                </div>
              )}

              {appState === 'ACTIVE' && (
                <div className="text-center py-6">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="font-bold text-slate-900 text-xl mb-2">Welcome to the Carelon Network</h4>
                  <p className="text-sm text-slate-600">Your onboarding is complete. Your profile has been provisioned to the member directory and claims engine.</p>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    );
  };

  // --- ADMIN DASHBOARD ---
  const renderAdminDashboard = () => (
    <div className="max-w-7xl mx-auto mt-8 px-4 h-[calc(100vh-8rem)] flex flex-col">
      <div className="mb-6 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Internal Operational Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Manage triage queues and contract negotiations.</p>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden pb-4">
        
        {/* Triage Queue - Left Column */}
        <div className="flex flex-col bg-slate-100/70 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-4 bg-white border-b border-slate-200 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Activity className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-800 text-lg">Medical Triage Queue</h3>
            </div>
            <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-1 rounded-full">
              {appState === 'MEDICAL_REVIEW' ? '1 Pending' : '0 Pending'}
            </span>
          </div>
          <div className="p-4 flex-1 overflow-y-auto space-y-4">
            
            {appState === 'MEDICAL_REVIEW' ? (
              <div className="bg-white rounded-lg border-2 border-blue-400 shadow-md p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded-bl-lg">High Priority</div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">{entityName}</h4>
                    <p className="text-xs font-medium text-slate-600">{entitySub}</p>
                  </div>
                </div>
                <div className="flex items-center text-[11px] font-bold text-green-700 bg-green-50 w-fit px-2 py-1 rounded border border-green-200 mb-4 mt-2">
                  <CheckCircle2 className="w-3 h-3 mr-1" /> {demoContext === 'tin' ? 'Facility & API Roster Checked' : 'CAQH Verified (Clean)'}
                </div>
                <button 
                  onClick={() => setAppState('CONTRACT_GENERATION')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold py-2.5 rounded-lg transition-colors shadow-sm"
                >
                  {demoContext === 'tin' ? 'Approve Facility & Roster' : 'Approve Medical'}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 text-slate-400">
                <CheckCircle2 className="w-8 h-8 mb-2 opacity-50" />
                <p className="text-sm font-medium">Queue is cleared.</p>
              </div>
            )}
            
            {/* Static Mock Card */}
            <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-4 opacity-60">
              <h4 className="font-bold text-slate-900">Dr. William Tell</h4>
              <p className="text-xs font-medium text-slate-600 mb-2">Dermatology • Low Priority Area</p>
              <span className="text-xs text-slate-500 italic">Held in bench queue. No action required.</span>
            </div>

          </div>
        </div>

        {/* Legal & Contracting Queue - Right Column */}
        <div className="flex flex-col bg-slate-100/70 rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-4 bg-white border-b border-slate-200 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Scale className="w-5 h-5 text-purple-600" />
              <h3 className="font-bold text-slate-800 text-lg">Contracting & Legal</h3>
            </div>
            <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-1 rounded-full">
               {['CONTRACT_GENERATION', 'ADMIN_REDLINE_REVIEW'].includes(appState) ? '1 Action Required' : '0 Pending'}
            </span>
          </div>
          <div className="p-4 flex-1 overflow-y-auto space-y-4">

            {appState === 'CONTRACT_GENERATION' && (
              <div className="bg-white rounded-lg border border-slate-300 shadow-sm p-5 relative">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-bold text-slate-900">{entityName}</h4>
                    <p className="text-xs font-medium text-slate-500">
                      {demoContext === 'tin' ? 'Roster Approved. Awaiting Master Contract.' : 'Medical Approved. Awaiting Contract.'}
                    </p>
                  </div>
                  <FileText className="text-slate-400 w-5 h-5" />
                </div>
                <button 
                  onClick={() => setAppState('PROVIDER_REVIEW')}
                  className="w-full mt-4 bg-slate-800 hover:bg-slate-900 text-white text-sm font-bold py-2.5 rounded-lg transition-colors"
                >
                  {demoContext === 'tin' ? 'Generate Master Group Contract' : 'Generate Standard Contract'}
                </button>
              </div>
            )}

            {appState === 'ADMIN_REDLINE_REVIEW' && (
              <div className="bg-white rounded-lg border-2 border-purple-400 shadow-md p-5 relative">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-slate-900">{entityName}</h4>
                    <p className="text-xs font-medium text-purple-600">Provider uploaded redlines.</p>
                  </div>
                  <Edit3 className="text-purple-500 w-5 h-5" />
                </div>
                
                {/* AI Analysis Block */}
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 mb-4">
                  <div className="flex items-center space-x-2 text-purple-800 font-bold text-xs mb-1">
                    <Bot className="w-4 h-4" />
                    <span>AI Legal Analysis</span>
                  </div>
                  <p className="text-sm text-purple-900 font-medium leading-snug">
                    "Liability clause changed from 30 to 60 days. This deviation is within Carelon's acceptable baseline risk parameters."
                  </p>
                </div>

                <button 
                  onClick={() => setAppState('PENDING_SIGNATURE')}
                  className="w-full bg-purple-600 hover:bg-purple-700 text-white text-sm font-bold py-2.5 rounded-lg transition-colors shadow-sm"
                >
                  Approve Modified Contract
                </button>
              </div>
            )}

            {!['CONTRACT_GENERATION', 'ADMIN_REDLINE_REVIEW'].includes(appState) && (
              <div className="flex flex-col items-center justify-center h-32 text-slate-400">
                <Scale className="w-8 h-8 mb-2 opacity-50" />
                <p className="text-sm font-medium">No pending legal actions.</p>
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-200">
      {renderNav()}
      
      <main>
        {activePersona === 'provider' && !loginType && renderProviderLogin()}
        {activePersona === 'provider' && loginType && renderProviderDashboard()}
        
        {activePersona === 'admin' && renderAdminDashboard()}
      </main>
    </div>
  );
}