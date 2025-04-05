import React, { useState } from 'react';

const Calendar = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState('week');
  const [showEventForm, setShowEventForm] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    date: '',
    startTime: '',
    endTime: '',
    type: 'meeting'
  });

  const [events, setEvents] = useState([
    {
      id: 1,
      title: "Design Review",
      startTime: "9:00",
      endTime: "10:00",
      date: "2024-01-10",
      type: "meeting",
      color: "bg-blue-50 text-blue-700"
    },
    {
      id: 2,
      title: "Team Interview",
      startTime: "11:00",
      endTime: "12:00",
      date: "2024-01-10",
      type: "interview",
      color: "bg-pink-50 text-pink-700"
    },
    {
      id: 3,
      title: "Project Planning",
      startTime: "14:00",
      endTime: "15:00",
      date: "2024-01-14",
      type: "review",
      color: "bg-purple-50 text-purple-700"
    }
  ]);

  const hours = Array.from({ length: 11 }, (_, i) => i + 8);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

  const formatHour = (hour) => {
    return `${hour}:00`;
  };

  const handleAddEvent = (e) => {
    e.preventDefault();
    const eventColor = 
      newEvent.type === 'meeting' ? "bg-blue-50 text-blue-700" :
      newEvent.type === 'interview' ? "bg-pink-50 text-pink-700" :
      "bg-purple-50 text-purple-700";

    const event = {
      id: events.length + 1,
      ...newEvent,
      color: eventColor
    };

    setEvents([...events, event]);
    setNewEvent({
      title: '',
      date: '',
      startTime: '',
      endTime: '',
      type: 'meeting'
    });
    setShowEventForm(false);
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Calendar</h1>
          <p className="text-sm text-gray-500">Here is a complete overview of your calendar.</p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={() => setShowEventForm(true)}
            className="h-[42px] px-4 bg-[#19BFB7] text-white rounded-lg hover:bg-[#15a5a0] flex items-center gap-2"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M10 4.16666V15.8333M4.16667 10H15.8333" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Add Event
          </button>
        </div>
      </div>

      {/* Calendar Controls */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center">
            <div className="text-lg font-semibold">
              <span className="text-[#19BFB7]">JAN</span>
              <span className="mx-2 text-gray-900">10</span>
            </div>
            <div className="text-sm text-gray-500 ml-2">
              Jan 1, 2025 - Jan 31, 2025
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-lg">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.67" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="grid grid-cols-[80px_repeat(5,1fr)] border-b">
          <div className="p-4 font-medium text-gray-500">Time</div>
          {days.map(day => (
            <div key={day} className="p-4 font-medium text-gray-900 border-l">{day}</div>
          ))}
        </div>

        <div className="grid grid-cols-[80px_repeat(5,1fr)]">
          {hours.map(hour => (
            <React.Fragment key={hour}>
              <div className="py-6 px-4 font-medium text-gray-500 border-b text-sm">
                {formatHour(hour)}
              </div>
              {days.map(day => (
                <div 
                  key={`${hour}-${day}`} 
                  className="p-2 border-l border-b min-h-[120px] relative"
                >
                  {events
                    .filter(event => {
                      const eventHour = parseInt(event.startTime.split(':')[0]);
                      return eventHour === hour;
                    })
                    .map(event => (
                      <div
                        key={event.id}
                        className={`absolute top-2 left-2 right-2 p-2 ${event.color} rounded-lg cursor-pointer hover:opacity-90`}
                      >
                        <div className="font-medium text-sm">{event.title}</div>
                        <div className="text-xs opacity-70">{event.startTime} - {event.endTime}</div>
                      </div>
                    ))}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Add Event Modal */}
      {showEventForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 w-[500px]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Add New Event</h2>
              <button 
                onClick={() => setShowEventForm(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            </div>
            
            <form onSubmit={handleAddEvent} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Title
                </label>
                <input
                  type="text"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({...newEvent, title: e.target.value})}
                  className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#19BFB7]"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={newEvent.date}
                  onChange={(e) => setNewEvent({...newEvent, date: e.target.value})}
                  className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#19BFB7]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Start Time
                  </label>
                  <input
                    type="time"
                    value={newEvent.startTime}
                    onChange={(e) => setNewEvent({...newEvent, startTime: e.target.value})}
                    className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#19BFB7]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    End Time
                  </label>
                  <input
                    type="time"
                    value={newEvent.endTime}
                    onChange={(e) => setNewEvent({...newEvent, endTime: e.target.value})}
                    className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#19BFB7]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Event Type
                </label>
                <select
                  value={newEvent.type}
                  onChange={(e) => setNewEvent({...newEvent, type: e.target.value})}
                  className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#19BFB7]"
                >
                  <option value="meeting">Meeting</option>
                  <option value="interview">Interview</option>
                  <option value="review">Review</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setShowEventForm(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-white bg-[#19BFB7] rounded-lg hover:bg-[#15a5a0]"
                >
                  Add Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar; 