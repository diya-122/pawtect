'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import axios from 'axios';

const Map = dynamic(() => import('@/components/Map'), { ssr: false });

export default function ReportPage() {
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<File[]>([]);
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [reportId, setReportId] = useState<string | null>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    setImages(Array.from(e.target.files));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) {
      alert('Please select a location on the map');
      return;
    }
    setIsSubmitting(true);

    try {
      // For now, we send metadata; implement file upload to storage (Firebase S3 etc.) later
      const payload = {
        description,
        location: {
          type: 'Point',
          coordinates: [location.lng, location.lat],
        },
        images: images.map((f) => ({ name: f.name, size: f.size })),
      };

      const res = await axios.post('/api/reports', payload);
      setReportId(res.data.reportId || res.data._id || null);
    } catch (err) {
      console.error(err);
      alert('Error submitting report');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-gray-900">Report Cruelty</h1>
        <p className="mt-1 text-sm text-gray-500">Provide details and evidence to help us respond quickly.</p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-6 bg-white p-6 rounded-lg shadow">
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <div className="mt-1">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={4}
                required
                className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Images / Video (optional)</label>
            <input type="file" multiple onChange={handleFiles} className="mt-2" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Location</label>
            <div className="mt-2 h-80 rounded-lg overflow-hidden border border-gray-200">
              <Map onMapClick={(latlng) => setLocation(latlng)} />
            </div>
            {location && (
              <p className="mt-2 text-sm text-gray-500">Selected: {location.lat.toFixed(5)}, {location.lng.toFixed(5)}</p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <button type="submit" disabled={isSubmitting} className="inline-flex items-center rounded-md bg-indigo-600 px-4 py-2 text-white">
              {isSubmitting ? 'Submitting...' : 'Submit Report'}
            </button>
            {reportId && (
              <div className="text-sm text-green-600">Your report ID: {reportId}</div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}