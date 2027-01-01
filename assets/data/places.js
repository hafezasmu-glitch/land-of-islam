// [Bangla, English, latitude, longitude, time zone]. Coordinates are city centres.
window.LOI_PLACES = (function () {
  var D = 'Asia/Dhaka';
  return [
    ['ঢাকা', 'Dhaka', 23.8103, 90.4125, D], ['চট্টগ্রাম', 'Chattogram', 22.3569, 91.7832, D], ['সিলেট', 'Sylhet', 24.8949, 91.8687, D],
    ['রাজশাহী', 'Rajshahi', 24.3745, 88.6042, D], ['খুলনা', 'Khulna', 22.8456, 89.5403, D], ['বরিশাল', 'Barishal', 22.7010, 90.3535, D],
    ['রংপুর', 'Rangpur', 25.7439, 89.2752, D], ['ময়মনসিংহ', 'Mymensingh', 24.7471, 90.4203, D], ['কুমিল্লা', 'Cumilla', 23.4607, 91.1809, D],
    ['গাজীপুর', 'Gazipur', 23.9999, 90.4203, D], ['নারায়ণগঞ্জ', 'Narayanganj', 23.6238, 90.5000, D], ['বগুড়া', 'Bogura', 24.8465, 89.3776, D],
    ['যশোর', 'Jashore', 23.1664, 89.2081, D], ['দিনাজপুর', 'Dinajpur', 25.6279, 88.6332, D], ['কক্সবাজার', "Cox's Bazar", 21.4272, 92.0058, D],
    ['নোয়াখালী', 'Noakhali', 22.8696, 91.0995, D], ['ফেনী', 'Feni', 23.0159, 91.3976, D], ['ব্রাহ্মণবাড়িয়া', 'Brahmanbaria', 23.9571, 91.1119, D],
    ['টাঙ্গাইল', 'Tangail', 24.2513, 89.9167, D], ['ফরিদপুর', 'Faridpur', 23.6071, 89.8429, D], ['কুষ্টিয়া', 'Kushtia', 23.9013, 89.1205, D],
    ['পাবনা', 'Pabna', 24.0064, 89.2372, D], ['সিরাজগঞ্জ', 'Sirajganj', 24.4534, 89.7007, D], ['জামালপুর', 'Jamalpur', 24.9375, 89.9378, D],
    ['হবিগঞ্জ', 'Habiganj', 24.3745, 91.4155, D], ['মৌলভীবাজার', 'Moulvibazar', 24.4829, 91.7774, D], ['সুনামগঞ্জ', 'Sunamganj', 25.0658, 91.3950, D],
    ['চাঁদপুর', 'Chandpur', 23.2333, 90.6713, D], ['লক্ষ্মীপুর', 'Lakshmipur', 22.9425, 90.8412, D], ['সাতক্ষীরা', 'Satkhira', 22.7185, 89.0705, D],
    ['বাগেরহাট', 'Bagerhat', 22.6516, 89.7859, D], ['পটুয়াখালী', 'Patuakhali', 22.3596, 90.3299, D], ['ভোলা', 'Bhola', 22.6859, 90.6482, D],
    ['রাঙ্গামাটি', 'Rangamati', 22.6533, 92.1789, D], ['ঠাকুরগাঁও', 'Thakurgaon', 26.0337, 88.4617, D], ['পঞ্চগড়', 'Panchagarh', 26.3411, 88.5542, D],
    ['মক্কা', 'Makkah', 21.4225, 39.8262, 'Asia/Riyadh'], ['মদীনা', 'Madinah', 24.4672, 39.6112, 'Asia/Riyadh'], ['রিয়াদ', 'Riyadh', 24.7136, 46.6753, 'Asia/Riyadh'],
    ['জেদ্দা', 'Jeddah', 21.4858, 39.1925, 'Asia/Riyadh'], ['দুবাই', 'Dubai', 25.2048, 55.2708, 'Asia/Dubai'], ['আবুধাবি', 'Abu Dhabi', 24.4539, 54.3773, 'Asia/Dubai'],
    ['দোহা', 'Doha', 25.2854, 51.5310, 'Asia/Qatar'], ['কুয়েত সিটি', 'Kuwait City', 29.3759, 47.9774, 'Asia/Kuwait'], ['মাস্কাট', 'Muscat', 23.5880, 58.3829, 'Asia/Muscat'],
    ['মানামা', 'Manama', 26.2285, 50.5860, 'Asia/Bahrain'], ['জেরুজালেম', 'Jerusalem', 31.7683, 35.2137, 'Asia/Jerusalem'], ['কায়রো', 'Cairo', 30.0444, 31.2357, 'Africa/Cairo'],
    ['ইস্তাম্বুল', 'Istanbul', 41.0082, 28.9784, 'Europe/Istanbul'], ['কলকাতা', 'Kolkata', 22.5726, 88.3639, 'Asia/Kolkata'], ['দিল্লি', 'Delhi', 28.6139, 77.2090, 'Asia/Kolkata'],
    ['করাচি', 'Karachi', 24.8607, 67.0011, 'Asia/Karachi'], ['লাহোর', 'Lahore', 31.5204, 74.3587, 'Asia/Karachi'], ['কুয়ালালামপুর', 'Kuala Lumpur', 3.1390, 101.6869, 'Asia/Kuala_Lumpur'],
    ['সিঙ্গাপুর', 'Singapore', 1.3521, 103.8198, 'Asia/Singapore'], ['জাকার্তা', 'Jakarta', -6.2088, 106.8456, 'Asia/Jakarta'], ['লন্ডন', 'London', 51.5074, -0.1278, 'Europe/London'],
    ['বার্মিংহাম', 'Birmingham', 52.4862, -1.8904, 'Europe/London'], ['রোম', 'Rome', 41.9028, 12.4964, 'Europe/Rome'], ['প্যারিস', 'Paris', 48.8566, 2.3522, 'Europe/Paris'],
    ['নিউ ইয়র্ক', 'New York', 40.7128, -74.0060, 'America/New_York'], ['টরন্টো', 'Toronto', 43.6532, -79.3832, 'America/Toronto'], ['লস অ্যাঞ্জেলেস', 'Los Angeles', 34.0522, -118.2437, 'America/Los_Angeles'],
    ['সিডনি', 'Sydney', -33.8688, 151.2093, 'Australia/Sydney']
  ];
})();
