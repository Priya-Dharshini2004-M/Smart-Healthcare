import { useEffect, useRef, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa"; // Using Fa icons as per your original

const SlotSelector = ({ docSlots, slotIndex, slotTime, setSlotTime }) => {
  const containerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const checkScrollability = () => {
    if (containerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = containerRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth -1); // -1 for precision
    }
  };

  useEffect(() => {
    // Initial scroll to make selected time visible if it exists, or to the start
    if (containerRef.current && docSlots.length > 0 && docSlots[slotIndex] && docSlots[slotIndex].length > 0) {
        const selectedSlotElement = Array.from(containerRef.current.children).find(
            child => child.textContent === slotTime?.toLowerCase()
        );

        if (selectedSlotElement) {
            selectedSlotElement.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
        } else {
            // containerRef.current.scrollLeft = 0; // Scroll to start if no specific slot selected
        }
        checkScrollability(); // Check scrollability on load/update
    }
  }, [docSlots, slotIndex, slotTime]);


  const handleScroll = () => {
    checkScrollability();
  };

  const scrollLeft = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: -200, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (containerRef.current) {
      containerRef.current.scrollBy({ left: 200, behavior: "smooth" });
    }
  };
  
  // Current day's slots from the main `availableSlotsByDay` structure
  // Assuming docSlots is now the `availableSlotsByDay[selectedDateIndex].times` array
  const currentDayTimes = docSlots; // If you pass only the times array for the selected day

  return (
    <div className="flex items-center relative w-full mt-4">
      {/* Left Arrow Button */}
      <button
        className={`p-2.5 rounded-full transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-1
                    ${canScrollLeft ? "bg-slate-100 hover:bg-slate-200 text-slate-600 shadow-sm" : "bg-transparent text-slate-300 cursor-not-allowed"}`}
        onClick={scrollLeft}
        disabled={!canScrollLeft}
        aria-label="Scroll previous time slots"
      >
        <FaChevronLeft size={16} />
      </button>

      {/* Scrollable Slots Container */}
      <div 
        ref={containerRef}
        onScroll={handleScroll}
        className="flex-1 mx-2 overflow-x-auto scroll-smooth whitespace-nowrap 
                   scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent scrollbar-thumb-rounded-full py-1"
                   // Using tailwind-scrollbar plugin for custom scrollbar. Remove if not using.
                   // If not using plugin, 'scrollbar-hide' can be used to hide default, but custom is better.
      >
        {currentDayTimes && currentDayTimes.length > 0 ? (
          currentDayTimes.map((time, index) => (
            <button
              key={index}
              onClick={() => setSlotTime(time)}
              className={`inline-block text-sm font-medium flex-shrink-0 px-5 py-2.5 rounded-full cursor-pointer mx-1.5 border transition-all duration-200 ease-in-out
                          focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-sky-500
                          ${time === slotTime
                            ? "bg-sky-600 text-white border-sky-700 shadow-md"
                            : "bg-white border-slate-300 text-slate-700 hover:border-sky-500 hover:text-sky-600"
                          }`}
            >
              {time.toLowerCase()} {/* Assuming time is a string like "10:00 AM" */}
            </button>
          ))
        ) : (
          <div className="w-full text-center px-5 py-2.5 text-sm text-slate-500 bg-slate-100 rounded-lg">
            No available slots for this day.
          </div>
        )}
      </div>

      {/* Right Arrow Button */}
      <button
        className={`p-2.5 rounded-full transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-1
                    ${canScrollRight ? "bg-slate-100 hover:bg-slate-200 text-slate-600 shadow-sm" : "bg-transparent text-slate-300 cursor-not-allowed"}`}
        onClick={scrollRight}
        disabled={!canScrollRight}
        aria-label="Scroll next time slots"
      >
        <FaChevronRight size={16} />
      </button>
    </div>
  );
};

export default SlotSelector;