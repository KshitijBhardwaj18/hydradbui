'use client';

export function ClusterConfigTab() {
  return (
    <div className='flex flex-col gap-6'>
      <div
        className='rounded-lg bg-[#222222] p-6 shadow-[0_1px_4px_0_rgba(12,12,13,0.05)]'
        style={{ border: '0.5px solid #5B5B5B' }}
      >
        <div className='mb-5 flex flex-col gap-1'>
          <h2 className='text-lg font-semibold text-white' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            Cluster Configuration
          </h2>
          <p className='text-base text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            View and manage your cluster settings
          </p>
        </div>

        <div className='rounded-lg border border-dashed border-[#5B5B5B] p-8 text-center'>
          <p className='text-sm text-[#A7A7A7]' style={{ fontFamily: 'Satoshi, sans-serif' }}>
            No cluster configuration available. Deploy a cluster first to manage its settings here.
          </p>
        </div>
      </div>
    </div>
  );
}
