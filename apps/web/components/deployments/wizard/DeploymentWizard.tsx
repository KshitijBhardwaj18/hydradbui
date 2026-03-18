'use client';

import { ArrowLeft, ArrowRight, Rocket } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { toast } from 'sonner';
import { StepSidebar } from './StepSidebar';
import { StepBasicInfo } from './steps/StepBasicInfo';
import { StepCloudSetup } from './steps/StepCloudSetup';
import { StepNetwork } from './steps/StepNetwork';
import { StepCluster } from './steps/StepCluster';
import { StepAddons } from './steps/StepAddons';
import { StepDatabase } from './steps/StepDatabase';
import { StepReview } from './steps/StepReview';
import { DEFAULT_FORM_DATA, WIZARD_STEPS } from './types';
import type { DeploymentFormData } from './types';

export function DeploymentWizard() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<DeploymentFormData>(DEFAULT_FORM_DATA);
  const [isDeploying, setIsDeploying] = useState(false);

  const updateForm = (updates: Partial<DeploymentFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < WIZARD_STEPS.length) {
      setCurrentStep((s) => s + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((s) => s - 1);
    } else {
      router.push('/dashboard');
    }
  };

  const handleDeploy = async () => {
    setIsDeploying(true);
    try {
      toast.success('Deployment initiated! This typically takes 10-15 minutes.');
      router.push('/dashboard');
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Deployment failed';
      toast.error(msg);
    } finally {
      setIsDeploying(false);
    }
  };

  const isLastStep = currentStep === WIZARD_STEPS.length;

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex items-center justify-between'>
        <div className='flex flex-col gap-0.5'>
          <h1 className='text-xl font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Create Deployment
          </h1>
          <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Configure your cloud deployment settings
          </p>
        </div>
        <span className='text-sm font-medium text-[#FF4400]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Step {currentStep} of {WIZARD_STEPS.length}
        </span>
      </div>

      <div className='flex gap-6'>
        <div className='w-52 flex-shrink-0'>
          <StepSidebar currentStep={currentStep} />
        </div>

        <div className='min-w-0 flex-1'>{renderStep()}</div>
      </div>

      <div
        className='flex items-center justify-between px-6 py-4'
        style={{ backgroundColor: '#222222', borderTop: '0.5px solid #5B5B5B' }}
      >
        <button
          type='button'
          onClick={handleBack}
          className='flex items-center rounded-lg bg-transparent px-4 py-2 text-sm font-medium text-white transition-colors hover:opacity-90'
          style={{ border: '0.67px solid #A7A7A7', fontFamily: 'Satoshi, sans-serif' }}
        >
          <ArrowLeft className='mr-2 h-4 w-4' />
          Back
        </button>

        <div className='flex gap-2'>
          {isLastStep ? (
            <button
              type='button'
              onClick={handleDeploy}
              disabled={isDeploying}
              className='flex items-center rounded-lg bg-[#FF4400] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#E63D00] disabled:opacity-60'
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <Rocket className='mr-2 h-4 w-4' />
              {isDeploying ? 'Deploying...' : 'Deploy'}
            </button>
          ) : (
            <button
              type='button'
              onClick={handleNext}
              className='flex items-center rounded-lg bg-[#FF4400] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#E63D00]'
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              Next
              <ArrowRight className='ml-2 h-4 w-4' />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  function renderStep() {
    switch (currentStep) {
      case 1:
        return <StepBasicInfo data={formData} onChange={updateForm} />;
      case 2:
        return <StepCloudSetup data={formData} onChange={updateForm} />;
      case 3:
        return <StepNetwork data={formData} onChange={updateForm} />;
      case 4:
        return <StepCluster data={formData} onChange={updateForm} />;
      case 5:
        return <StepAddons data={formData} onChange={updateForm} />;
      case 6:
        return <StepDatabase data={formData} onChange={updateForm} />;
      case 7:
        return <StepReview data={formData} />;
      default:
        return null;
    }
  }
}
