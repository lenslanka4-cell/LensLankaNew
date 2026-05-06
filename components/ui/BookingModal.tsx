"use client";

import React from "react";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-inverse-surface/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-surface-container-lowest shadow-2xl animate-in fade-in">
        {/* Modal Header */}
        <div className="sticky top-0 bg-surface-container-lowest z-10 border-b border-outline-variant/30 px-6 md:px-8 py-5 md:py-6 flex justify-between items-center">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Request a Booking</h2>
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary transition-colors p-2 -mr-2"
          >
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
        </div>

        <div className="p-6 md:p-8">
          <form className="space-y-8 md:space-y-10" onSubmit={(e) => e.preventDefault()}>
            {/* Wedding Date Selection */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
                Wedding Date
              </label>
              <div className="relative">
                <input
                  className="w-full bg-surface-container-low border-outline-variant border py-3 md:py-4 px-4 md:px-6 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
                  type="date"
                />
                <span className="material-symbols-outlined absolute right-4 md:right-6 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                  calendar_month
                </span>
              </div>
            </div>

            {/* Package Selection Cards */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
                Select Package
              </label>
              <div className="grid grid-cols-1 gap-3 md:gap-4">
                {/* Full Day */}
                <label className="relative flex items-center p-4 md:p-6 border border-outline-variant cursor-pointer hover:border-primary-container transition-all group bg-surface hover:bg-surface-container-low">
                  <input
                    defaultChecked
                    className="h-4 w-4 md:h-5 md:w-5 text-primary focus:ring-primary border-outline-variant"
                    name="package"
                    type="radio"
                    value="full"
                  />
                  <div className="ml-4 md:ml-6 flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2">
                      <div>
                        <span className="font-headline-md text-on-surface block">Full Day Coverage</span>
                        <p className="text-on-surface-variant font-body-md mt-1">
                          12 hours of coverage, 2 photographers, premium album.
                        </p>
                      </div>
                      <span className="font-label-sm text-label-sm text-primary whitespace-nowrap sm:ml-4">
                        RS. 450,000
                      </span>
                    </div>
                  </div>
                </label>

                {/* Half Day */}
                <label className="relative flex items-center p-4 md:p-6 border border-outline-variant cursor-pointer hover:border-primary-container transition-all group bg-surface hover:bg-surface-container-low">
                  <input
                    className="h-4 w-4 md:h-5 md:w-5 text-primary focus:ring-primary border-outline-variant"
                    name="package"
                    type="radio"
                    value="half"
                  />
                  <div className="ml-4 md:ml-6 flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2">
                      <div>
                        <span className="font-headline-md text-on-surface block">Half Day</span>
                        <p className="text-on-surface-variant font-body-md mt-1">
                          6 hours of coverage, 1 photographer, digital gallery.
                        </p>
                      </div>
                      <span className="font-label-sm text-label-sm text-primary whitespace-nowrap sm:ml-4">
                        RS. 220,000
                      </span>
                    </div>
                  </div>
                </label>

                {/* Pre-shoot */}
                <label className="relative flex items-center p-4 md:p-6 border border-outline-variant cursor-pointer hover:border-primary-container transition-all group bg-surface hover:bg-surface-container-low">
                  <input
                    className="h-4 w-4 md:h-5 md:w-5 text-primary focus:ring-primary border-outline-variant"
                    name="package"
                    type="radio"
                    value="pre"
                  />
                  <div className="ml-4 md:ml-6 flex-1">
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1 sm:gap-2">
                      <div>
                        <span className="font-headline-md text-on-surface block">Pre-shoot Package</span>
                        <p className="text-on-surface-variant font-body-md mt-1">
                          3 hour outdoor session, 30 edited high-res images.
                        </p>
                      </div>
                      <span className="font-label-sm text-label-sm text-primary whitespace-nowrap sm:ml-4">
                        RS. 85,000
                      </span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Special Requests */}
            <div className="space-y-3">
              <label className="font-label-sm text-label-sm text-on-surface-variant tracking-[0.2em] uppercase">
                Special Requests &amp; Notes
              </label>
              <textarea
                className="w-full bg-surface-container-low border-outline-variant border py-3 md:py-4 px-4 md:px-6 font-body-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none min-h-[100px] md:min-h-[120px]"
                placeholder="Tell us about your vision, specific locations, or any cultural traditions..."
              ></textarea>
            </div>

            {/* Footer Action */}
            <div className="pt-6 border-t border-outline-variant/30 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">
              <div className="flex items-center gap-3 text-on-surface-variant/70">
                <span className="material-symbols-outlined text-[20px]">verified</span>
                <p className="font-label-sm text-[11px] uppercase tracking-wider">
                  Quality Guarantee Protected
                </p>
              </div>
              <button
                className="w-full md:w-auto bg-primary text-on-primary px-10 md:px-12 py-4 md:py-5 font-label-sm text-label-sm uppercase tracking-[0.2em] shadow-xl hover:bg-on-primary-container transition-all active:scale-[0.98]"
                type="submit"
              >
                Send Booking Request
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
