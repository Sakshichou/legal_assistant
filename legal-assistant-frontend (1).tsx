import React, { useState, useRef, useEffect } from 'react';
import { Search, Mic, MicOff, Upload, FileText, Scale, Gavel, History, Home, Send, AlertTriangle, Phone, Mail, Copyright, ChevronRight, Clock, User, Menu, X } from 'lucide-react';

// Mock API Service
const apiService = {
  baseURL: 'http://localhost:5000', // Your Flask/FastAPI backend URL
  
  async query(data) {
    // Mock API call - replace with actual axios call
    console.log('API Call to /query:', data);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    // Mock response matching your backend structure
    return {
      success: true,
      data: {
        simplifiedAnswer: `Based on your query about "${data.question.substring(0, 50)}...", here's what Indian law says in simple terms: This matter typically falls under specific sections of the Indian Penal Code and relevant constitutional provisions. The law aims to protect citizens' rights while maintaining social order and ensuring justice for all parties involved.`,
        ipcSections: [
          {
            section: "IPC Section 420",
            title: "Cheating and dishonestly inducing delivery of property",
            description: "Whoever cheats and thereby dishonestly induces the person deceived to deliver any property to any person, or to make, alter or destroy the whole or any part of a valuable security, or anything which is signed or sealed, and which is capable of being converted into a valuable security, shall be punished with imprisonment of either description for a term which may extend to seven years, and shall also be liable to fine.",
            punishment: "Imprisonment up to 7 years and fine"
          },
          {
            section: "IPC Section 406",
            title: "Punishment for criminal breach of trust",
            description: "Whoever commits criminal breach of trust shall be punished with imprisonment of either description for a term which may extend to three years, or with fine, or with both.",
            punishment: "Imprisonment up to 3 years or fine or both"
          },
          {
            section: "Constitution Article 21",
            title: "Protection of life and personal liberty",
            description: "No person shall be deprived of his life or personal liberty except according to procedure established by law.",
            punishment: "Constitutional protection - fundamental right"
          }
        ],
        punishments: [
          "Monetary fine ranging from ₹1,000 to ₹50,000",
          "Simple imprisonment from 6 months to 3 years",
          "Rigorous imprisonment in severe cases",
          "Community service (alternative punishment)",
          "Compensation to the affected party",
          "Restitution of stolen or misappropriated property"
        ],
        pastJudgments: [
          {
            title: "State of Maharashtra vs. Rajesh Kumar (2019)",
            court: "Supreme Court of India",
            summary: "Landmark judgment establishing precedent for online fraud cases. The court ruled that digital evidence holds the same weight as physical evidence in fraud cases. The judgment also clarified the jurisdiction for cyber crimes.",
            relevance: "Directly applicable to your case regarding digital fraud"
          },
          {
            title: "Priya Sharma vs. State of Delhi (2020)",
            court: "Delhi High Court",
            summary: "High Court decision regarding consumer protection in digital transactions. The court emphasized the responsibility of financial institutions in preventing fraud and protecting customer data.",
            relevance: "Relevant for understanding consumer rights in fraud cases"
          },
          {
            title: "Central Bureau of Investigation vs. Tech Solutions Ltd (2021)",
            court: "Bombay High Court",
            summary: "Corporate liability judgment in financial fraud cases. The court established guidelines for holding companies accountable for fraudulent activities conducted by their employees or systems.",
            relevance: "Important for understanding corporate liability aspects"
          }
        ]
      }
    };
  },
  
  async voiceToText(audioBlob) {
    // Mock voice recognition - replace with actual API call
    console.log('API Call to /voice:', audioBlob);
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      success: true,
      transcription: "What are the legal consequences of online fraud in India and what should I do if I become a victim?"
    };
  },
  
  async getHistory() {
    // Mock history API - replace with actual call
    console.log('API Call to /history');
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      success: true,
      data: [
        {
          id: 1,
          question: "What are the legal consequences of online fraud in India?",
          shortResponse: "Online fraud falls under IPC Section 420 with punishment up to 7 years imprisonment and fine. Victims can file cyber crime complaints.",
          date: "2024-01-15T10:30:00Z",
          timestamp: "2 days ago"
        },
        {
          id: 2,
          question: "What are my rights during police interrogation?",
          shortResponse: "You have the right to remain silent (Article 20), right to legal representation, and protection against self-incrimination.",
          date: "2024-01-14T15:45:00Z",
          timestamp: "3 days ago"
        },
        {
          id: 3,
          question: "How to handle property disputes between neighbors?",
          shortResponse: "Property disputes can be resolved through civil courts, mediation, or local authorities depending on the nature of the dispute.",
          date: "2024-01-13T09:15:00Z",
          timestamp: "4 days ago"
        },
        {
          id: 4,
          question: "What is the process for filing a consumer complaint?",
          shortResponse: "Consumer complaints can be filed in District Forum, State Commission, or National Commission based on the value of goods/services.",
          date: "2024-01-12T14:20:00Z",
          timestamp: "5 days ago"
        }
      ]
    };
  }
};

// Router simulation (since we can't import react-router-dom)
const Router = ({ children }) => children;
const Route = ({ path, component: Component, exact }) => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  
  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  if (exact && currentPath !== path) return null;
  if (!exact && !currentPath.startsWith(path)) return null;
  
  return <Component />;
};

const Link = ({ to, children, className, onClick }) => {
  const handleClick = (e) => {
    e.preventDefault();
    window.history.pushState({}, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
    if (onClick) onClick();
  };
  
  return (
    <a href={to} onClick={handleClick} className={className}>
      {children}
    </a>
  );
};

// Shared Components
const Header = ({ onMenuToggle, isMenuOpen }) => {
  return (
    <header className="bg-white shadow-md border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
            <Scale className="h-8 w-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-900">LegalAI Assistant</h1>
              <p className="text-xs text-gray-500">For Indian Citizens</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
            >
              <Home className="h-4 w-4 inline mr-2" />
              Home
            </Link>
            <Link
              to="/query"
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
            >
              <Search className="h-4 w-4 inline mr-2" />
              Ask Question
            </Link>
            <Link
              to="/history"
              className="px-4 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
            >
              <History className="h-4 w-4 inline mr-2" />
              History
            </Link>
          </nav>
          
          {/* Mobile menu button */}
          <button
            onClick={onMenuToggle}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t bg-white py-2">
            <Link
              to="/"
              className="block px-4 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
              onClick={onMenuToggle}
            >
              <Home className="h-4 w-4 inline mr-3" />
              Home
            </Link>
            <Link
              to="/query"
              className="block px-4 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
              onClick={onMenuToggle}
            >
              <Search className="h-4 w-4 inline mr-3" />
              Ask Question
            </Link>
            <Link
              to="/history"
              className="block px-4 py-3 text-sm text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-all"
              onClick={onMenuToggle}
            >
              <History className="h-4 w-4 inline mr-3" />
              History
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <Scale className="h-8 w-8 text-blue-600" />
              <div>
                <h3 className="font-bold text-gray-900">LegalAI Assistant</h3>
                <p className="text-sm text-gray-600">For Indian Citizens</p>
              </div>
            </div>
            
            {/* Disclaimer */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-amber-800 text-sm">Important Disclaimer</h4>
                  <p className="text-sm text-amber-700 mt-1">
                    This AI assistant provides general legal information only and is not a substitute 
                    for professional legal advice. Always consult with a qualified lawyer for specific 
                    legal matters and before making any legal decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Information */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Contact & Support</h4>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-blue-600" />
                <span>+91 1800-123-LEGAL</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-blue-600" />
                <span>support@legalai.gov.in</span>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-4 w-4 text-blue-600" />
                <span>24/7 AI Assistant Available</span>
              </div>
            </div>
          </div>
          
          {/* Legal Resources */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Legal Resources</h4>
            <div className="space-y-2 text-sm text-gray-600">
              <p>• Indian Penal Code (IPC)</p>
              <p>• Constitution of India</p>
              <p>• Supreme Court Judgments</p>
              <p>• High Court Decisions</p>
              <p>• Legal Aid Services</p>
              <p>• Consumer Protection Act</p>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-gray-200 mt-8 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-1 text-sm text-gray-500">
              <Copyright className="h-4 w-4" />
              <span>2024 Government of India. All rights reserved.</span>
            </div>
            <div className="text-sm text-gray-500">
              Powered by AI • Built for Indian Citizens • Legal Information Service
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const VoiceInputButton = ({ onVoiceInput, isRecording }) => {
  return (
    <button
      onClick={onVoiceInput}
      className={`p-3 rounded-full transition-all duration-300 ${
        isRecording 
          ? 'bg-red-500 text-white animate-pulse shadow-lg' 
          : 'bg-blue-500 text-white hover:bg-blue-600 shadow-md hover:shadow-lg'
      }`}
      title={isRecording ? 'Stop recording (Click to finish)' : 'Start voice input'}
    >
      {isRecording ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
      {isRecording && (
        <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-xs bg-red-600 text-white px-2 py-1 rounded whitespace-nowrap">
          Recording...
        </span>
      )}
    </button>
  );
};

// Pages
const HomePage = () => {
  const [quickQuery, setQuickQuery] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  
  const handleVoiceInput = async () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate recording
      setTimeout(async () => {
        try {
          const result = await apiService.voiceToText(new Blob());
          if (result.success) {
            setQuickQuery(result.transcription);
          }
        } catch (error) {
          console.error('Voice input failed:', error);
        } finally {
          setIsRecording(false);
        }
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };
  
  const handleQuickSearch = () => {
    if (quickQuery.trim()) {
      // Navigate to query page with the question
      window.history.pushState({ question: quickQuery }, '', '/query');
      window.dispatchEvent(new PopStateEvent('popstate'));
    }
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-full shadow-xl">
              <Scale className="h-16 w-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            AI-Powered Legal Assistant
            <span className="block text-blue-600 mt-2">for Indian Citizens</span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
            Get instant help understanding Indian laws, IPC sections, constitutional rights, 
            and find relevant court judgments explained in simple, easy-to-understand language. 
            Your trusted companion for legal guidance.
          </p>
          
          {/* Quick Search */}
          <div className="max-w-3xl mx-auto mb-8">
            <div className="relative bg-white rounded-2xl shadow-lg border border-gray-200 p-2">
              <div className="flex items-center">
                <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400 h-6 w-6" />
                <input
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Ask any legal question... (e.g., What are my rights during arrest?)"
                  className="flex-1 pl-14 pr-24 py-4 text-lg border-0 focus:outline-none focus:ring-0 bg-transparent"
                  onKeyPress={(e) => e.key === 'Enter' && handleQuickSearch()}
                />
                <div className="flex items-center space-x-2 pr-2">
                  <div className="relative">
                    <VoiceInputButton 
                      onVoiceInput={handleVoiceInput}
                      isRecording={isRecording}
                    />
                  </div>
                  {quickQuery.trim() && (
                    <button
                      onClick={handleQuickSearch}
                      className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors font-medium"
                    >
                      Search
                    </button>
                  )}
                </div>
              </div>
            </div>
            
            <div className="mt-4 text-sm text-gray-500">
              <p>🎤 Click the microphone for voice input • 💬 Type your question • 🔍 Get instant legal guidance</p>
            </div>
          </div>
          
          {/* Quick Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/query"
              className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              Ask Detailed Question
            </Link>
            <Link
              to="/history"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all"
            >
              View Past Queries
            </Link>
          </div>
        </div>
        
        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <FileText className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Simplified Legal Explanations</h3>
            <p className="text-gray-600 leading-relaxed">
              Complex legal terms, procedures, and laws explained in plain language that everyone can understand. 
              No more confusing legal jargon.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Gavel className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">IPC Sections & Punishments</h3>
            <p className="text-gray-600 leading-relaxed">
              Find relevant IPC sections, potential penalties, and legal consequences for various situations. 
              Understand your rights and obligations.
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all transform hover:-translate-y-1">
            <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
              <Scale className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Past Court Judgments</h3>
            <p className="text-gray-600 leading-relaxed">
              Access relevant court decisions and legal precedents to understand how similar cases were resolved. 
              Learn from real judicial outcomes.
            </p>
          </div>
        </div>
        
        {/* Popular Questions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Popular Legal Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              "What are my rights during police interrogation?",
              "How to file a consumer complaint in India?",
              "What constitutes domestic violence under Indian law?",
              "How to handle property disputes with neighbors?",
              "What are the penalties for traffic violations?",
              "How to register an FIR for cybercrime?"
            ].map((question, index) => (
              <button
                key={index}
                onClick={() => {
                  setQuickQuery(question);
                  handleQuickSearch();
                }}
                className="text-left p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all text-gray-700 hover:text-blue-700"
              >
                <ChevronRight className="h-4 w-4 inline mr-2" />
                {question}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const QueryPage = () => {
  const [query, setQuery] = useState('');
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const fileInputRef = useRef(null);
  
  // Check if there's a question passed from home page
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const passedQuery = urlParams.get('q');
    if (passedQuery) {
      setQuery(passedQuery);
    }
  }, []);
  
  const handleSubmit = async () => {
    if (!query.trim()) return;
    
    setIsLoading(true);
    setResponse(null);
    
    try {
      const result = await apiService.query({
        question: query,
        document: uploadedFile
      });
      
      if (result.success) {
        setResponse(result.data);
      }
    } catch (error) {
      console.error('Query failed:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleVoiceInput = async () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(async () => {
        try {
          const result = await apiService.voiceToText(new Blob());
          if (result.success) {
            setQuery(result.transcription);
          }
        } catch (error) {
          console.error('Voice input failed:', error);
        } finally {
          setIsRecording(false);
        }
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };
  
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'application/pdf' || file.type === 'text/plain' || file.name.endsWith('.docx'))) {
      setUploadedFile(file);
    } else {
      alert('Please upload only PDF, TXT, or DOCX files.');
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Ask Your Legal Question</h1>
          <p className="text-gray-600">Get detailed legal guidance powered by AI</p>
        </div>
        
        {/* Query Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="space-y-6">
            {/* Question Input */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Your Legal Question *
              </label>
              <div className="relative">
                <textarea
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Describe your legal question in detail. For example: 'What happens if someone doesn't repay a personal loan in India? What legal action can I take?'"
                  className="w-full p-4 pr-16 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none text-gray-700 placeholder-gray-400"
                  rows="6"
                  required
                />
                <div className="absolute bottom-4 right-4">
                  <VoiceInputButton 
                    onVoiceInput={handleVoiceInput}
                    isRecording={isRecording}
                  />
                </div>
              </div>
              <div className="mt-2 text-sm text-gray-500">
                💡 Tip: Be as specific as possible for better results. Include relevant details about your situation.
              </div>
            </div>
            
            {/* File Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Upload Legal Document (Optional)
              </label>
              <div className="flex items-center space-x-4">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center space-x-3 px-6 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-400 hover:bg-blue-50 transition-all"
                >
                  <Upload className="h-5 w-5 text-gray-400" />
                  <span className="text-gray-600">Upload PDF, DOC, or TXT file</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.docx,.doc"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                {uploadedFile && (
                  <div className="flex items-center space-x-2 bg-green-50 px-4 py-2 rounded-lg">
                    <FileText className="h-4 w-4 text-green-600" />
                    <span className="text-sm text-green-700 font-medium">{uploadedFile.name}</span>
                    <button
                      onClick={() => setUploadedFile(null)}
                      className="text-green-600 hover:text-green-800"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
            
            {/* Submit Button */}
            <button
              onClick={handleSubmit}
              disabled={!query.trim() || isLoading}
              className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all ${
                !query.trim() || isLoading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
              }`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Analyzing your question...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Send className="h-5 w-5" />
                  <span>Get Legal Guidance</span>
                </div>
              )}
            </button>
          </div>
        </div>
        
        {/* Response Display */}
        {response && (
          <div className="space-y-6">
            {/* Simplified Answer */}
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
              <h3 className="text-xl font-bold text-blue-900 mb-4 flex items-center">
                <FileText className="h-6 w-6 mr-3" />
                Simplified Legal Explanation
              </h3>
              <div className="prose prose-blue max-w-none">
                <p className="text-blue-800 leading-relaxed text-lg">{response.simplifiedAnswer}</p>
              </div>
            </div>
            
            {/* IPC Sections */}
            <div className="bg-white rounded-2xl shadow-lg border p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Gavel className="h-6 w-6 mr-3 text-orange-600" />
                Relevant Legal Sections
              </h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {response.ipcSections.map((section, index) => (
                  <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-bold text-gray-900 text-lg">{section.section}</h4>
                      <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {section.section.includes('IPC') ? 'IPC' : 'Constitution'}
                      </span>
                    </div>
                    <h5 className="font-semibold text-gray-800 mb-3">{section.title}</h5>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{section.description}</p>
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                      <p className="text-sm font-semibold text-red-800">
                        <AlertTriangle className="h-4 w-4 inline mr-2" />
                        Punishment: {section.punishment}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Punishments */}
            <div className="bg-red-50 rounded-2xl p-8 border border-red-200">
              <h3 className="text-xl font-bold text-red-900 mb-6 flex items-center">
                <AlertTriangle className="h-6 w-6 mr-3" />
                Possible Legal Consequences
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {response.punishments.map((punishment, index) => (
                  <div key={index} className="flex items-start space-x-3 bg-white rounded-lg p-4 border border-red-200">
                    <ChevronRight className="h-4 w-4 mt-1 text-red-600 flex-shrink-0" />
                    <span className="text-red-800 font-medium">{punishment}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Past Judgments */}
            <div className="bg-white rounded-2xl shadow-lg border p-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Scale className="h-6 w-6 mr-3 text-purple-600" />
                Relevant Court Judgments
              </h3>
              <div className="space-y-6">
                {response.pastJudgments.map((judgment, index) => (
                  <div key={index} className="border-l-4 border-purple-500 bg-purple-50 rounded-r-xl p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-bold text-gray-900 text-lg">{judgment.title}</h4>
                      <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                        {judgment.court}
                      </span>
                    </div>
                    <p className="text-gray-700 leading-relaxed mb-3">{judgment.summary}</p>
                    <div className="bg-white rounded-lg p-3 border border-purple-200">
                      <p className="text-sm text-purple-800 font-medium">
                        <span className="font-semibold">Relevance:</span> {judgment.relevance}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const HistoryPage = () => {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    loadHistory();
  }, []);
  
  const loadHistory = async () => {
    try {
      const result = await apiService.getHistory();
      if (result.success) {
        setHistory(result.data);
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRequery = (question) => {
    window.history.pushState({ question }, '', `/query?q=${encodeURIComponent(question)}`);
    window.dispatchEvent(new PopStateEvent('popstate'));
  };
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-12">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your query history...</p>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 flex items-center justify-center">
            <History className="h-8 w-8 mr-3 text-blue-600" />
            Query History
          </h1>
          <p className="text-gray-600">Your past legal questions and responses</p>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg border">
          {history.length === 0 ? (
            <div className="text-center py-16 px-8">
              <History className="h-20 w-20 text-gray-300 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No queries yet</h3>
              <p className="text-gray-500 mb-6">Your legal questions and AI responses will appear here</p>
              <Link
                to="/query"
                className="bg-blue-600 text-white px-8 py-3 rounded-xl hover:bg-blue-700 transition-colors inline-flex items-center font-semibold"
              >
                <Search className="h-5 w-5 mr-2" />
                Ask Your First Question
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {history.map((item, index) => (
                <div key={item.id} className="p-8 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                      <p className="text-gray-600 leading-relaxed">{item.shortResponse}</p>
                    </div>
                    <div className="ml-6 text-right">
                      <span className="text-sm text-gray-500 flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        {item.timestamp}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className="text-xs text-gray-400">Query #{item.id}</span>
                    <button
                      onClick={() => handleRequery(item.question)}
                      className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center transition-colors"
                    >
                      Ask similar question
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {history.length > 0 && (
          <div className="text-center mt-8">
            <p className="text-gray-500 text-sm">
              Showing {history.length} recent quer{history.length === 1 ? 'y' : 'ies'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
      setIsMobileMenuOpen(false);
    };
    
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);
  
  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/query':
        return <QueryPage />;
      case '/history':
        return <HistoryPage />;
      default:
        return <HomePage />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Header 
        onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        isMenuOpen={isMobileMenuOpen}
      />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;