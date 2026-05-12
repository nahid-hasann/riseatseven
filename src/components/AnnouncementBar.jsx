import React from 'react';

const AnnouncementBar = () => {
    return (
        /* ডেক্সটপে হিরো সেকশনের সাথে মেলাতে ১৪১০px কন্টেন্ট উইডথ নিশ্চিত করা হয়েছে */
        <div className="w-full bg-[#f2f2f0] flex justify-center items-center py-2 px-3">
            <button
                type="button"
                /* ডেক্সটপে উইডথ ১৪১০px এবং হাইট ৩২px (আপনার স্ক্রিনশট অনুযায়ী) */
                /* মোবাইলে হাইট ৭২px করা হয়েছে আপনার দ্বিতীয় স্ক্রিনশটের ভ্যালু অনুযায়ী */
                className="group relative overflow-hidden bg-[#b2f6e3] h-[32px]  w-full  rounded-[16px] flex justify-center items-center transition-all duration-600 ease-[cubic-bezier(0.135,0.9,0.15,1)] border-none outline-none cursor-pointer"
                style={{
                    /* Computed ভ্যালু অনুযায়ী প্যাডিং ফিক্স করা হলো */
                    // padding: '8px 20px',
                    boxSizing: 'border-box'
                }}
            >
                {/* অ্যানিমেশনের জন্য দুটি টেক্সট লেয়ার */}
                <div className="relative flex flex-col items-center overflow-hidden">
                    {/* মেইন টেক্সট */}
                    <p className="text-[14px] font-semibold text-[#111212] tracking-[-0.49px] leading-[14px] font-saans transition-transform duration-400 group-hover:-translate-y-10 antialiased m-0">
                        🚨 The Category Leaderboard - Live Now
                    </p>

                    {/* হোভার করলে এই টেক্সটটি উপরে আসবে */}
                    <p className="absolute top-10 text-[14px] font-semibold text-[#111212] tracking-[-0.49px] leading-[14px] font-saans transition-transform duration-400 group-hover:-translate-y-10 antialiased m-0">
                        🚨 The Category Leaderboard - Live Now
                    </p>
                </div>
            </button>
        </div>
    );
};

export default AnnouncementBar;