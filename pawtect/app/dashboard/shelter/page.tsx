'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Tab } from '@headlessui/react';
import { 
  ClipboardDocumentListIcon, 
  UserGroupIcon, 
  PhotoIcon,
  MapPinIcon,
  ArrowPathIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';
import Map from '@/components/Map';

const tabs = [
  { name: 'Overview', icon: ClipboardDocumentListIcon },
  { name: 'Add New Rescue', icon: PhotoIcon },
  { name: 'Manage Animals', icon: MapPinIcon },
  { name: 'Volunteer Requests', icon: UserGroupIcon },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function ShelterDashboard() {
  const { data: session } = useSession();
  const [selectedTab, setSelectedTab] = useState(0);

  // Mock data - replace with real data from your API
  const animals = [
    {
      id: 'DOG-001',
      name: 'Max',
      status: 'Under Treatment',
      location: [18.5204, 73.8567], // Pune coordinates
      timeline: [
        { date: '2025-10-30', status: 'Rescued', description: 'Found injured' },
        { date: '2025-10-30', status: 'Under Treatment', description: 'Started treatment' },
      ],
    },
    {
      id: 'DOG-002',
      name: 'Luna',
      status: 'Available for Adoption',
      location: [18.5314, 73.8446], // Different location in Pune
      timeline: [
        { date: '2025-10-29', status: 'Rescued', description: 'Found abandoned' },
        { date: '2025-10-30', status: 'Available for Adoption', description: 'Ready for adoption' },
      ],
    },
  ];

  const volunteers = [
    {
      id: 'VOL-001',
      name: 'John Doe',
      status: 'Pending',
      appliedDate: '2025-10-30',
      experience: '2 years with animal rescue',
    },
    {
      id: 'VOL-002',
      name: 'Jane Smith',
      status: 'Active',
      appliedDate: '2025-10-28',
      experience: 'Veterinary student',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                {session?.user?.name || 'Shelter'} Dashboard
              </h1>
              <p className="mt-1 text-sm text-gray-500">
                Manage rescues, volunteers, and resources
              </p>
            </div>
            <div className="flex space-x-3">
              <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-0.5 text-sm font-medium text-green-800">
                <ShieldCheckIcon className="h-4 w-4 mr-1" />
                Verified Shelter
              </span>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow">
            <Tab.Group selectedIndex={selectedTab} onChange={setSelectedTab}>
              <Tab.List className="flex space-x-1 rounded-t-lg bg-gray-50 p-1">
                {tabs.map((tab) => (
                  <Tab
                    key={tab.name}
                    className={({ selected }) =>
                      classNames(
                        'flex items-center gap-2 w-full rounded-lg py-2.5 text-sm font-medium leading-5',
                        'focus:outline-none focus:ring-2 ring-offset-2 ring-offset-blue-400 ring-white ring-opacity-60',
                        selected
                          ? 'bg-white text-blue-600 shadow'
                          : 'text-gray-600 hover:bg-white/[0.12] hover:text-blue-600'
                      )
                    }
                  >
                    <tab.icon className="h-5 w-5" />
                    {tab.name}
                  </Tab>
                ))}
              </Tab.List>
              <Tab.Panels className="p-4">
                <Tab.Panel>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                      <h3 className="text-lg font-medium text-gray-900">Active Animals</h3>
                      <p className="mt-2 text-3xl font-semibold text-indigo-600">24</p>
                      <div className="mt-4">
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>Under Treatment</span>
                          <span>12</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>Available for Adoption</span>
                          <span>8</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-500">
                          <span>Critical Care</span>
                          <span>4</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                      <h3 className="text-lg font-medium text-gray-900">Recent Activity</h3>
                      <div className="mt-4 space-y-4">
                        {animals[0].timeline.map((event, idx) => (
                          <div key={idx} className="flex gap-3">
                            <ArrowPathIcon className="h-5 w-5 text-gray-400" />
                            <div>
                              <p className="text-sm text-gray-900">{event.description}</p>
                              <p className="text-xs text-gray-500">{event.date}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-gray-200 md:col-span-2 lg:col-span-1">
                      <h3 className="text-lg font-medium text-gray-900">Resources</h3>
                      <div className="mt-4 space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Food Stock</span>
                          <span className="text-green-600">Sufficient</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Medical Supplies</span>
                          <span className="text-yellow-600">Running Low</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-gray-500">Volunteer Hours</span>
                          <span className="text-green-600">120hrs this week</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-4">Animal Locations</h3>
                    <div className="h-96 rounded-lg overflow-hidden border border-gray-200">
                      <Map
                        center={[18.5204, 73.8567]}
                        markers={animals.map(animal => ({
                          id: animal.id,
                          position: animal.location as [number, number],
                          title: `${animal.name} (${animal.id})`,
                          status: animal.status,
                        }))}
                      />
                    </div>
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="max-w-2xl mx-auto">
                    <form className="space-y-6">
                      <div>
                        <label htmlFor="photos" className="block text-sm font-medium text-gray-700">
                          Upload Photos
                        </label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                          <div className="space-y-1 text-center">
                            <PhotoIcon className="mx-auto h-12 w-12 text-gray-400" />
                            <div className="flex text-sm text-gray-600">
                              <label
                                htmlFor="file-upload"
                                className="relative cursor-pointer rounded-md bg-white font-medium text-indigo-600 focus-within:outline-none focus-within:ring-2 focus-within:ring-indigo-500 focus-within:ring-offset-2 hover:text-indigo-500"
                              >
                                <span>Upload files</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple />
                              </label>
                              <p className="pl-1">or drag and drop</p>
                            </div>
                            <p className="text-xs text-gray-500">PNG, JPG up to 10MB</p>
                          </div>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-700">
                          Rescue Location
                        </label>
                        <div className="mt-1 h-64 rounded-lg overflow-hidden border border-gray-200">
                          <Map
                            center={[18.5204, 73.8567]}
                            onMapClick={(latlng) => {
                              console.log('Selected location:', latlng);
                            }}
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                          Notes
                        </label>
                        <div className="mt-1">
                          <textarea
                            id="notes"
                            name="notes"
                            rows={4}
                            className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                            placeholder="Describe the condition and circumstances..."
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="submit"
                          className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-indigo-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                          Save and Generate ID
                        </button>
                      </div>
                    </form>
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-4">
                    {animals.map((animal) => (
                      <div
                        key={animal.id}
                        className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{animal.name}</h3>
                            <p className="mt-1 text-sm text-gray-500">ID: {animal.id}</p>
                          </div>
                          <span
                            className={classNames(
                              'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                              animal.status === 'Under Treatment'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            )}
                          >
                            {animal.status}
                          </span>
                        </div>
                        <div className="mt-4">
                          <h4 className="text-sm font-medium text-gray-900">Timeline</h4>
                          <div className="mt-2 flow-root">
                            <ul className="-mb-8">
                              {animal.timeline.map((event, eventIdx) => (
                                <li key={eventIdx}>
                                  <div className="relative pb-8">
                                    {eventIdx !== animal.timeline.length - 1 ? (
                                      <span
                                        className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                                        aria-hidden="true"
                                      />
                                    ) : null}
                                    <div className="relative flex space-x-3">
                                      <div>
                                        <span className="h-8 w-8 rounded-full bg-gray-400 flex items-center justify-center ring-8 ring-white">
                                          <ArrowPathIcon className="h-5 w-5 text-white" aria-hidden="true" />
                                        </span>
                                      </div>
                                      <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                                        <div>
                                          <p className="text-sm text-gray-500">
                                            {event.description}
                                          </p>
                                        </div>
                                        <div className="text-right text-sm whitespace-nowrap text-gray-500">
                                          <time dateTime={event.date}>{event.date}</time>
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-4">
                    {volunteers.map((volunteer) => (
                      <div
                        key={volunteer.id}
                        className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{volunteer.name}</h3>
                            <p className="mt-1 text-sm text-gray-500">ID: {volunteer.id}</p>
                          </div>
                          <span
                            className={classNames(
                              'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                              volunteer.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            )}
                          >
                            {volunteer.status}
                          </span>
                        </div>
                        <div className="mt-2">
                          <p className="text-sm text-gray-500">{volunteer.experience}</p>
                        </div>
                        <div className="mt-4 flex justify-between text-sm text-gray-500">
                          <span>Applied: {volunteer.appliedDate}</span>
                          {volunteer.status === 'Pending' && (
                            <div className="flex space-x-2">
                              <button
                                type="button"
                                className="inline-flex items-center rounded-md border border-transparent bg-green-600 px-3 py-1 text-xs font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                className="inline-flex items-center rounded-md border border-transparent bg-red-600 px-3 py-1 text-xs font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                              >
                                Reject
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Tab.Panel>
              </Tab.Panels>
            </Tab.Group>
          </div>
        </div>
      </div>
    </div>
  );
}