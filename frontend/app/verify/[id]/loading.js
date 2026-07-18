import Image from 'next/image';
import LoadingSpinner from '@/components/common/LoadingSpinner';

export default function VerifyLoading() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      <Image src="/blue.png" alt="Bantay Ani" width={280} height={152} className="h-12 w-auto object-contain mb-8" priority />
      <LoadingSpinner size="md" />
      <p className="mt-4 text-sm text-gray-500">Verifying report...</p>
    </div>
  );
}