'use client';

import type { DeploymentFormData } from '../types';

interface Props {
  data: DeploymentFormData;
  onChange: (updates: Partial<DeploymentFormData>) => void;
}

const labelClassName = 'text-base font-medium text-white';
const hintClassName = 'text-xs text-[#A7A7A7]';

function DarkSwitch({
  checked,
  onCheckedChange,
}: {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <button
      type='button'
      role='switch'
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
        checked ? 'bg-[#FF4400]' : 'bg-[#5B5B5B]'
      }`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
          checked ? 'left-6' : 'left-0.5'
        }`}
      />
    </button>
  );
}

export function StepAddons({ data, onChange }: Props) {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Cluster Add-ons
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Enable additional services for your cluster
        </p>
      </div>

      <div className='flex flex-col gap-3'>
        <div
          className='flex items-center justify-between rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
          style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
        >
          <div className='flex flex-col gap-1'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              VPC CNI
            </label>
            <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Amazon VPC CNI plugin for pod networking with native VPC IP addresses
            </p>
          </div>
          <DarkSwitch checked={data.enableVpcCni} onCheckedChange={(v) => onChange({ enableVpcCni: v })} />
        </div>

        <div
          className='flex items-center justify-between rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
          style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
        >
          <div className='flex flex-col gap-1'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Kafka (Self-managed)
            </label>
            <p className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Deploy self-managed Kafka cluster for event streaming
            </p>
          </div>
          <DarkSwitch checked={data.enableKafka} onCheckedChange={(v) => onChange({ enableKafka: v })} />
        </div>
      </div>
    </div>
  );
}
