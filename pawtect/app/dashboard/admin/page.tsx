'use client';

import { useState } from 'react';
import { useSession } from 'next-auth/react';
import { Tab } from '@headlessui/react';
import {
  BuildingOfficeIcon,
  DocumentMagnifyingGlassIcon,
  ChartBarIcon,
  ClockIcon,
} from '@heroicons/react/24/outline';
import Map from '@/components/Map';

const tabs = [
  { name: 'Shelter Verification', icon: BuildingOfficeIcon },
  { name: 'Reports Review', icon: DocumentMagnifyingGlassIcon },
  { name: 'Analytics', icon: ChartBarIcon },
  { name: 'Audit Logs', icon: ClockIcon },
];

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ');
}

export default function AdminDashboard() {
  const { data: session } = useSession();
  const [selectedTab, setSelectedTab] = useState(0);

  // Mock data - replace with real data from your API
  const shelters = [
    {
      id: 'SH-001',
      name: 'Happy Paws Shelter',
      status: 'Pending',
      location: 'Mumbai, Maharashtra',
      licenseNumber: 'LIC-2025-001',
      appliedDate: '2025-10-30',
    },
    {
      id: 'SH-002',
      name: 'Animal Care Foundation',
      status: 'Verified',
      location: 'Pune, Maharashtra',
      licenseNumber: 'LIC-2025-002',
      appliedDate: '2025-10-28',
    },
  ];

  const reports = [
    {
      id: 'RPT-001',
      description: 'Dog found injured near Main Street',
      status: 'Critical',
      location: [18.5204, 73.8567],
      reporter: 'John Doe',
      date: '2025-10-30',
      aiScore: 0.85,
    },
    {
      id: 'RPT-002',
      description: 'Stray dogs in residential area',
      status: 'Pending',
      location: [18.5314, 73.8446],
      reporter: 'Jane Smith',
      date: '2025-10-29',
      aiScore: 0.45,
    },
  ];

  const analyticsData = {
    rescuesByCity: [
      { city: 'Mumbai', count: 245 },
      { city: 'Pune', count: 189 },
      { city: 'Bangalore', count: 156 },
      { city: 'Delhi', count: 134 },
    ],
    shelterPerformance: [
      { name: 'Happy Paws', adoptionRate: 75, rescues: 120 },
      { name: 'Animal Care', adoptionRate: 82, rescues: 95 },
      { name: 'City Shelter', adoptionRate: 68, rescues: 150 },
    ],
  };

  const auditLogs = [
    {
      id: 'LOG-001',
      action: 'Status Update',
      entity: 'DOG-001',
      user: 'shelter@happypaws.org',
      timestamp: '2025-10-30 14:25:00',
      details: 'Changed status from "Under Treatment" to "Available for Adoption"',
      hash: '0x1234...5678',
    },
    {
      id: 'LOG-002',
      action: 'New Report',
      entity: 'RPT-001',
      user: 'john.doe@email.com',
      timestamp: '2025-10-30 12:15:00',
      details: 'Created new cruelty report',
      hash: '0x9abc...def0',
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-6">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">Admin Dashboard</h1>
            <p className="mt-1 text-sm text-gray-500">
              Monitor and manage platform operations
            </p>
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
                  <div className="space-y-4">
                    {shelters.map((shelter) => (
                      <div
                        key={shelter.id}
                        className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{shelter.name}</h3>
                            <p className="mt-1 text-sm text-gray-500">ID: {shelter.id}</p>
                          </div>
                          <span
                            className={classNames(
                              'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                              shelter.status === 'Pending'
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            )}
                          >
                            {shelter.status}
                          </span>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Location</p>
                            <p className="font-medium">{shelter.location}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">License Number</p>
                            <p className="font-medium">{shelter.licenseNumber}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Applied Date</p>
                            <p className="font-medium">{shelter.appliedDate}</p>
                          </div>
                        </div>
                        {shelter.status === 'Pending' && (
                          <div className="mt-6 flex justify-end space-x-3">
                            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700">
                              Reject
                            </button>
                            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700">
                              Verify
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-6">
                    <div className="h-96 rounded-lg overflow-hidden border border-gray-200">
                      <Map
                        center={[18.5204, 73.8567]}
                        markers={reports.map(report => ({
                          id: report.id,
                          position: report.location as [number, number],
                          title: report.description,
                          status: report.status,
                        }))}
                      />
                    </div>

                    <div className="space-y-4">
                      {reports.map((report) => (
                        <div
                          key={report.id}
                          className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-medium text-gray-900">{report.id}</h3>
                              <p className="mt-1 text-sm text-gray-500">{report.description}</p>
                            </div>
                            <div className="flex flex-col items-end space-y-2">
                              <span
                                className={classNames(
                                  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                                  report.status === 'Critical'
                                    ? 'bg-red-100 text-red-800'
                                    : 'bg-yellow-100 text-yellow-800'
                                )}
                              >
                                {report.status}
                              </span>
                              <span className="text-xs text-gray-500">
                                AI Score: {(report.aiScore * 100).toFixed(0)}%
                              </span>
                            </div>
                          </div>
                          <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                            <div>
                              <p className="text-gray-500">Reporter</p>
                              <p className="font-medium">{report.reporter}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Date</p>
                              <p className="font-medium">{report.date}</p>
                            </div>
                          </div>
                          <div className="mt-6 flex justify-end space-x-3">
                            <button className="inline-flex items-center px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
                              Assign to Shelter
                            </button>
                            <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700">
                              Mark as Resolved
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                      <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Rescues by City</h3>
                        <div className="space-y-4">
                          {analyticsData.rescuesByCity.map((city) => (
                            <div key={city.city} className="flex items-center justify-between">
                              <span className="text-sm text-gray-500">{city.city}</span>
                              <div className="flex items-center space-x-4">
                                <div className="w-32 bg-gray-200 rounded-full h-2">
                                  <div
                                    className="bg-indigo-600 h-2 rounded-full"
                                    style={{
                                      width: `${(city.count / analyticsData.rescuesByCity[0].count) * 100}%`,
                                    }}
                                  />
                                </div>
                                <span className="text-sm font-medium">{city.count}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">Shelter Performance</h3>
                        <div className="space-y-4">
                          {analyticsData.shelterPerformance.map((shelter) => (
                            <div key={shelter.name} className="space-y-2">
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-500">{shelter.name}</span>
                                <span className="text-sm font-medium">{shelter.adoptionRate}%</span>
                              </div>
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="bg-green-600 h-2 rounded-full"
                                  style={{ width: `${shelter.adoptionRate}%` }}
                                />
                              </div>
                              <p className="text-xs text-gray-500">
                                {shelter.rescues} total rescues
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Tab.Panel>

                <Tab.Panel>
                  <div className="space-y-4">
                    {auditLogs.map((log) => (
                      <div
                        key={log.id}
                        className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="text-lg font-medium text-gray-900">{log.action}</h3>
                            <p className="mt-1 text-sm text-gray-500">{log.details}</p>
                          </div>
                          <span className="text-xs text-gray-500">{log.timestamp}</span>
                        </div>
                        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Entity ID</p>
                            <p className="font-medium">{log.entity}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">User</p>
                            <p className="font-medium">{log.user}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Blockchain Hash</p>
                            <p className="font-medium font-mono text-xs">{log.hash}</p>
                          </div>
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