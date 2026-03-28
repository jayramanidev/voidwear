import React, { useState } from 'react';
import LiquidGlassCard from '../components/LiquidGlassCard';
import LiquidGlassButton from '../components/LiquidGlassButton';
import { useCart } from '../context/CartContext';

const steps = ['CONTACT', 'SHIPPING', 'PAYMENT', 'REVIEW'];

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    cardNumber: '',
    expDate: '',
    cvc: ''
  });
  const [errors, setErrors] = useState({});
  const [orderComplete, setOrderComplete] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: null });
    }
  };

  const validateStep = () => {
    let newErrors = {};
    let isValid = true;
    
    if (currentStep === 0) {
      if (!formData.email) { 
        newErrors.email = 'EMAIL REQUIRED'; 
        isValid = false; 
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) { 
        newErrors.email = 'INVALID EMAIL FORMAT'; 
        isValid = false; 
      }
    } else if (currentStep === 1) {
      if (!formData.firstName) { newErrors.firstName = 'REQUIRED'; isValid = false; }
      if (!formData.lastName) { newErrors.lastName = 'REQUIRED'; isValid = false; }
      if (!formData.address) { newErrors.address = 'REQUIRED'; isValid = false; }
    } else if (currentStep === 2) {
      const strippedCard = formData.cardNumber.replace(/\s+/g, '');
      if (!strippedCard || strippedCard.length < 15) { 
        newErrors.cardNumber = 'INVALID CARD (MIN 15 DIGITS)'; 
        isValid = false; 
      }
      if (!formData.expDate) { newErrors.expDate = 'REQUIRED'; isValid = false; }
      if (!formData.cvc || formData.cvc.length < 3) { newErrors.cvc = 'INVALID CVC'; isValid = false; }
    }

    setErrors(newErrors);
    return isValid;
  };

  const nextStep = () => {
    if (validateStep()) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const submitOrder = (e) => {
    e.preventDefault();
    if (currentStep === 3) {
      setOrderComplete(true);
      clearCart();
    }
  };

  const InputField = ({ name, type = "text", placeholder, containerClass = "" }) => (
    <div className={containerClass}>
      <input 
        type={type} 
        name={name}
        value={formData[name]}
        onChange={handleChange}
        placeholder={placeholder} 
        className={`w-full bg-surface-container-high border-x-0 border-t-0 border-b px-4 py-4 text-bone font-dm focus:ring-0 focus:border-void-blue placeholder:text-bone/30 transition-colors bg-transparent ${errors[name] ? 'border-error' : 'border-white/20'}`} 
      />
      {errors[name] && <span className="text-error font-space text-[10px] tracking-widest mt-2 block">{errors[name]}</span>}
    </div>
  );

  if (orderComplete) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="font-bebas text-7xl text-neon-green mb-8">TRANSACTION LOGGED</h1>
        <p className="font-dm text-lg text-bone/60 mb-12">TRANSMISSION_ID: {Math.random().toString(36).substring(2, 10).toUpperCase()}</p>
        <LiquidGlassButton onClick={() => window.location.href = '/'} className="mx-auto">RETURN TO CORE</LiquidGlassButton>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-bebas text-6xl text-bone mb-12 text-center">CHECKOUT</h1>
      
      {/* LiquidGlass Step Indicator */}
      <LiquidGlassCard className="mb-12 rounded-full overflow-hidden p-2 grid grid-cols-4 gap-2">
        {steps.map((stepName, i) => (
          <div 
            key={stepName} 
            className={`flex items-center justify-center py-3 rounded-full transition-all duration-500 font-space text-[10px] tracking-widest ${
              currentStep === i 
                ? 'bg-void-blue text-white shadow-[0_0_15px_rgba(79,70,255,0.5)]' 
                : currentStep > i 
                  ? 'bg-white/10 text-neon-green' 
                  : 'text-bone/20'
            }`}
          >
            <span className="hidden sm:inline">0{i + 1}.</span> {stepName}
          </div>
        ))}
      </LiquidGlassCard>

      <LiquidGlassCard className="p-8 md:p-12 rounded-2xl relative">
        <div className="min-h-[300px]">
          {/* STEP 0: CONTACT */}
          {currentStep === 0 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="font-space text-sm tracking-widest text-void-blue mb-8">COMMUNICATION VECTOR</h2>
              <div className="space-y-6">
                <InputField name="email" type="email" placeholder="EMAIL ADDRESS" />
              </div>
            </div>
          )}

          {/* STEP 1: SHIPPING */}
          {currentStep === 1 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="font-space text-sm tracking-widest text-void-blue mb-8">PHYSICAL DESTINATION</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-6">
                <InputField name="firstName" placeholder="FIRST NAME" />
                <InputField name="lastName" placeholder="LAST NAME" />
                <InputField name="address" placeholder="FULL STREET ADDRESS" containerClass="md:col-span-2" />
              </div>
            </div>
          )}

          {/* STEP 2: PAYMENT */}
          {currentStep === 2 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="font-space text-sm tracking-widest text-void-blue mb-8">CREDENTIALS</h2>
              <div className="space-y-6">
                <InputField name="cardNumber" placeholder="CARD NUMBER (16 DIGITS)" />
                <div className="grid grid-cols-2 gap-6">
                  <InputField name="expDate" placeholder="MM/YY" />
                  <InputField name="cvc" placeholder="CVC" />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: REVIEW */}
          {currentStep === 3 && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="font-space text-sm tracking-widest text-neon-green mb-8">CONFIRM PROTOCOL</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8 font-dm text-sm text-bone">
                <div className="space-y-2 p-4 border border-white/5 rounded-xl bg-white/5">
                  <span className="font-space text-[10px] text-bone/40 block">DESTINATION</span>
                  <p>{formData.firstName} {formData.lastName}</p>
                  <p>{formData.address}</p>
                  <p className="text-bone/60 mt-2">{formData.email}</p>
                </div>
                
                <div className="space-y-2 p-4 border border-white/5 rounded-xl bg-white/5">
                  <span className="font-space text-[10px] text-bone/40 block">FINANCIAL</span>
                  <p>CARD ENDING IN •••• {formData.cardNumber.slice(-4) || 'XXXX'}</p>
                  <p className="mt-4"><span className="text-bone/40 block text-[10px] font-space">TOTAL DEDUCTION</span></p>
                  <p className="font-space text-xl text-neon-green">${cartTotal ? cartTotal.toFixed(2) : '0.00'}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Controls */}
        <div className="flex justify-between items-center mt-12 pt-8 border-t border-white/10">
          {currentStep > 0 ? (
            <button 
              onClick={prevStep} 
              className="font-space text-xs tracking-widest text-bone/60 hover:text-white transition-colors py-2 px-4"
            >
              [ RETREAT ]
            </button>
          ) : <div></div>}

          {currentStep < 3 ? (
            <LiquidGlassButton variant="default" onClick={nextStep} className="px-8 py-3">
              ADVANCE
            </LiquidGlassButton>
          ) : (
            <LiquidGlassButton variant="neon" onClick={submitOrder} className="px-8 py-3">
              INITIATE TRANSFER
            </LiquidGlassButton>
          )}
        </div>
      </LiquidGlassCard>
    </div>
  );
};

export default Checkout;
