'use client';

import type { DeploymentFormData } from '../types';

interface Props {
  data: DeploymentFormData;
  onChange: (updates: Partial<DeploymentFormData>) => void;
}

const inputClassName =
  'h-10 w-full rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white placeholder:text-[#9A9A9A] focus:border-[#FF4400] focus:outline-none';
const selectClassName =
  'h-10 w-full rounded-lg border-[0.7px] border-[#5B5B5B] bg-[#202020] px-3.5 py-2 text-base text-white focus:border-[#FF4400] focus:outline-none';
const labelClassName = 'text-base font-medium text-white';
const hintClassName = 'text-xs text-[#A7A7A7]';

export function StepCluster({ data, onChange }: Props) {
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex flex-col gap-1'>
        <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Cluster Configuration
        </h2>
        <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
          Configure your Kubernetes cluster settings
        </p>
      </div>

      <div
        className='flex flex-col gap-5 rounded-lg p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ backgroundColor: '#222222', border: '0.5px solid #5B5B5B' }}
      >
        <div className='grid grid-cols-1 gap-5 md:grid-cols-2'>
          <div className='flex flex-col gap-1.5'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Kubernetes Version
            </label>
            <select
              value={data.kubernetesVersion}
              onChange={(e) => onChange({ kubernetesVersion: e.target.value })}
              className={selectClassName}
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <option value='1.31'>1.31</option>
              <option value='1.30'>1.30</option>
              <option value='1.29'>1.29</option>
              <option value='1.28'>1.28</option>
            </select>
          </div>

          <div className='flex flex-col gap-1.5'>
            <label className={labelClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
              Node Instance Type
            </label>
            <select
              value={data.nodeInstanceType}
              onChange={(e) => onChange({ nodeInstanceType: e.target.value })}
              className={selectClassName}
              style={{ fontFamily: 'Satoshi, sans-serif' }}
            >
              <option value='t3.medium'>t3.medium</option>
              <option value='t3.large'>t3.large</option>
              <option value='t3.xlarge'>t3.xlarge</option>
              <option value='m5.large'>m5.large</option>
              <option value='m5.xlarge'>m5.xlarge</option>
            </select>
          </div>
        </div>

        <div className='border-t border-[#5B5B5B] pt-5'>
          <label className='mb-3 block text-sm font-medium text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Node Scaling
          </label>
          <div className='grid grid-cols-3 gap-5'>
            <div className='flex flex-col gap-1.5'>
              <label className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Min Nodes
              </label>
              <input
                type='number'
                value={data.minNodes}
                onChange={(e) => onChange({ minNodes: Number(e.target.value) })}
                className={inputClassName}
                min={1}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Desired Nodes
              </label>
              <input
                type='number'
                value={data.desiredNodes}
                onChange={(e) => onChange({ desiredNodes: Number(e.target.value) })}
                className={inputClassName}
                min={1}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
            </div>
            <div className='flex flex-col gap-1.5'>
              <label className={hintClassName} style={{ fontFamily: 'Satoshi, sans-serif' }}>
                Max Nodes
              </label>
              <input
                type='number'
                value={data.maxNodes}
                onChange={(e) => onChange({ maxNodes: Number(e.target.value) })}
                className={inputClassName}
                min={1}
                style={{ fontFamily: 'Satoshi, sans-serif' }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
