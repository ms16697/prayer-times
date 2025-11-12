// Prayer times data for November 2025
const prayerTimesData = {
    1: { fajr: "6:13 AM", fajrIqamah: "6:45 AM", dhuhr: "12:57 PM", dhuhrIqamah: "1:35 PM", asrHanafi: "4:17 PM", asrIqamah: "4:45 PM", maghrib: "6:01 PM", maghribIqamah: "6:06 PM", isha: "7:23 PM", ishaIqamah: "8:00 PM" },
    2: { fajr: "5:15 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:15 PM", asrIqamah: "3:30 PM", maghrib: "5:00 PM", maghribIqamah: "5:05 PM", isha: "6:22 PM", ishaIqamah: "7:00 PM" },
    3: { fajr: "5:16 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:14 PM", asrIqamah: "3:30 PM", maghrib: "4:58 PM", maghribIqamah: "5:03 PM", isha: "6:20 PM", ishaIqamah: "7:00 PM" },
    4: { fajr: "5:17 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:13 PM", asrIqamah: "3:30 PM", maghrib: "4:57 PM", maghribIqamah: "5:02 PM", isha: "6:19 PM", ishaIqamah: "7:00 PM" },
    5: { fajr: "5:18 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:12 PM", asrIqamah: "3:30 PM", maghrib: "4:56 PM", maghribIqamah: "5:01 PM", isha: "6:18 PM", ishaIqamah: "7:00 PM" },
    6: { fajr: "5:19 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:10 PM", asrIqamah: "3:30 PM", maghrib: "4:55 PM", maghribIqamah: "5:00 PM", isha: "6:17 PM", ishaIqamah: "7:00 PM" },
    7: { fajr: "5:20 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "1:45 PM", asrHanafi: "3:09 PM", asrIqamah: "3:15 PM", maghrib: "4:53 PM", maghribIqamah: "4:58 PM", isha: "6:16 PM", ishaIqamah: "7:00 PM" },
    8: { fajr: "5:22 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:08 PM", asrIqamah: "3:15 PM", maghrib: "4:52 PM", maghribIqamah: "4:57 PM", isha: "6:15 PM", ishaIqamah: "7:00 PM" },
    9: { fajr: "5:23 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:07 PM", asrIqamah: "3:15 PM", maghrib: "4:51 PM", maghribIqamah: "4:56 PM", isha: "6:14 PM", ishaIqamah: "7:00 PM" },
    10: { fajr: "5:24 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:06 PM", asrIqamah: "3:15 PM", maghrib: "4:50 PM", maghribIqamah: "4:55 PM", isha: "6:13 PM", ishaIqamah: "7:00 PM" },
    11: { fajr: "5:25 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:05 PM", asrIqamah: "3:15 PM", maghrib: "4:49 PM", maghribIqamah: "4:54 PM", isha: "6:12 PM", ishaIqamah: "7:00 PM" },
    12: { fajr: "5:26 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:04 PM", asrIqamah: "3:15 PM", maghrib: "4:48 PM", maghribIqamah: "4:53 PM", isha: "6:11 PM", ishaIqamah: "7:00 PM" },
    13: { fajr: "5:27 AM", fajrIqamah: "6:30 AM", dhuhr: "11:57 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:03 PM", asrIqamah: "3:15 PM", maghrib: "4:46 PM", maghribIqamah: "4:51 PM", isha: "6:10 PM", ishaIqamah: "7:00 PM" },
    14: { fajr: "5:28 AM", fajrIqamah: "6:30 AM", dhuhr: "11:58 AM", dhuhrIqamah: "1:45 PM", asrHanafi: "3:02 PM", asrIqamah: "3:15 PM", maghrib: "4:45 PM", maghribIqamah: "4:50 PM", isha: "6:09 PM", ishaIqamah: "7:00 PM" },
    15: { fajr: "5:30 AM", fajrIqamah: "6:30 AM", dhuhr: "11:58 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:01 PM", asrIqamah: "3:15 PM", maghrib: "4:44 PM", maghribIqamah: "4:49 PM", isha: "6:09 PM", ishaIqamah: "7:00 PM" },
    16: { fajr: "5:31 AM", fajrIqamah: "6:30 AM", dhuhr: "11:58 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "3:00 PM", asrIqamah: "3:15 PM", maghrib: "4:43 PM", maghribIqamah: "4:48 PM", isha: "6:08 PM", ishaIqamah: "7:00 PM" },
    17: { fajr: "5:32 AM", fajrIqamah: "6:30 AM", dhuhr: "11:58 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:59 PM", asrIqamah: "3:15 PM", maghrib: "4:43 PM", maghribIqamah: "4:48 PM", isha: "6:07 PM", ishaIqamah: "7:00 PM" },
    18: { fajr: "5:33 AM", fajrIqamah: "6:30 AM", dhuhr: "11:58 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:58 PM", asrIqamah: "3:15 PM", maghrib: "4:42 PM", maghribIqamah: "4:47 PM", isha: "6:06 PM", ishaIqamah: "7:00 PM" },
    19: { fajr: "5:34 AM", fajrIqamah: "6:30 AM", dhuhr: "11:59 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:57 PM", asrIqamah: "3:15 PM", maghrib: "4:41 PM", maghribIqamah: "4:46 PM", isha: "6:06 PM", ishaIqamah: "7:00 PM" },
    20: { fajr: "5:35 AM", fajrIqamah: "6:30 AM", dhuhr: "11:59 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:57 PM", asrIqamah: "3:15 PM", maghrib: "4:40 PM", maghribIqamah: "4:45 PM", isha: "6:05 PM", ishaIqamah: "7:00 PM" },
    21: { fajr: "5:35 AM", fajrIqamah: "6:30 AM", dhuhr: "11:59 AM", dhuhrIqamah: "1:45 PM", asrHanafi: "2:57 PM", asrIqamah: "3:00 PM", maghrib: "4:40 PM", maghribIqamah: "4:45 PM", isha: "6:05 PM", ishaIqamah: "7:00 PM" },
    22: { fajr: "5:37 AM", fajrIqamah: "6:30 AM", dhuhr: "11:59 AM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:56 PM", asrIqamah: "3:00 PM", maghrib: "4:38 PM", maghribIqamah: "4:43 PM", isha: "6:04 PM", ishaIqamah: "7:00 PM" },
    23: { fajr: "5:38 AM", fajrIqamah: "6:30 AM", dhuhr: "12:00 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:54 PM", asrIqamah: "3:00 PM", maghrib: "4:38 PM", maghribIqamah: "4:43 PM", isha: "6:03 PM", ishaIqamah: "7:00 PM" },
    24: { fajr: "5:39 AM", fajrIqamah: "6:30 AM", dhuhr: "12:00 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:54 PM", asrIqamah: "3:00 PM", maghrib: "4:37 PM", maghribIqamah: "4:42 PM", isha: "6:03 PM", ishaIqamah: "7:00 PM" },
    25: { fajr: "5:40 AM", fajrIqamah: "6:30 AM", dhuhr: "12:00 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:53 PM", asrIqamah: "3:00 PM", maghrib: "4:37 PM", maghribIqamah: "4:42 PM", isha: "6:02 PM", ishaIqamah: "7:00 PM" },
    26: { fajr: "5:41 AM", fajrIqamah: "6:30 AM", dhuhr: "12:00 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:53 PM", asrIqamah: "3:00 PM", maghrib: "4:36 PM", maghribIqamah: "4:41 PM", isha: "6:02 PM", ishaIqamah: "7:00 PM" },
    27: { fajr: "5:43 AM", fajrIqamah: "6:30 AM", dhuhr: "12:01 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:52 PM", asrIqamah: "3:00 PM", maghrib: "4:35 PM", maghribIqamah: "4:40 PM", isha: "6:02 PM", ishaIqamah: "7:00 PM" },
    28: { fajr: "5:44 AM", fajrIqamah: "6:30 AM", dhuhr: "12:01 PM", dhuhrIqamah: "1:45 PM", asrHanafi: "2:52 PM", asrIqamah: "3:00 PM", maghrib: "4:35 PM", maghribIqamah: "4:40 PM", isha: "6:01 PM", ishaIqamah: "7:00 PM" },
    29: { fajr: "5:44 AM", fajrIqamah: "6:30 AM", dhuhr: "12:01 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:51 PM", asrIqamah: "3:00 PM", maghrib: "4:34 PM", maghribIqamah: "4:39 PM", isha: "6:01 PM", ishaIqamah: "7:00 PM" },
    30: { fajr: "5:45 AM", fajrIqamah: "6:30 AM", dhuhr: "12:02 PM", dhuhrIqamah: "12:45 PM", asrHanafi: "2:51 PM", asrIqamah: "3:00 PM", maghrib: "4:34 PM", maghribIqamah: "4:39 PM", isha: "6:01 PM", ishaIqamah: "7:00 PM" }
};

function getCurrentDate() {
    const now = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return now.toLocaleDateString('en-US', options);
}

function getCurrentDay() {
    const now = new Date();
    return now.getDate();
}

function getDayOfWeek() {
    const now = new Date();
    return now.getDay(); // 0 = Sunday, 1 = Monday, ..., 5 = Friday, 6 = Saturday
}

function displayPrayerTimes() {
    const currentDay = getCurrentDay();
    const dayOfWeek = getDayOfWeek();
    
    // Update current date display
    document.getElementById('current-date').textContent = getCurrentDate();
    
    // Get prayer times for current day
    const todayTimes = prayerTimesData[currentDay];
    
    if (todayTimes) {
        // Update Fajr
        document.getElementById('fajr-start').textContent = todayTimes.fajr;
        document.getElementById('fajr-iqamah').textContent = todayTimes.fajrIqamah;
        
        // Update Dhuhr (special handling for Friday)
        document.getElementById('dhuhr-start').textContent = todayTimes.dhuhr;
        document.getElementById('dhuhr-iqamah').textContent = todayTimes.dhuhrIqamah;
        
        // Update Asr (show Hanafi time and Iqamah)
        document.getElementById('asr-hanafi').textContent = todayTimes.asrHanafi;
        document.getElementById('asr-iqamah').textContent = todayTimes.asrIqamah;
        
        // Update Maghrib
        document.getElementById('maghrib-start').textContent = todayTimes.maghrib;
        document.getElementById('maghrib-iqamah').textContent = todayTimes.maghribIqamah;
        
        // Update Isha
        document.getElementById('isha-start').textContent = todayTimes.isha;
        document.getElementById('isha-iqamah').textContent = todayTimes.ishaIqamah;
    }
}

function convertTo24Hour(timeStr) {
    const [time, modifier] = timeStr.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') {
        hours = '00';
    }
    if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12;
    }
    return `${hours}:${minutes}`;
}

function getNextPrayer() {
    const currentDay = getCurrentDay();
    const todayTimes = prayerTimesData[currentDay];
    
    if (!todayTimes) return null;
    
    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();
    
    const prayers = [
        { name: 'Fajr', time: todayTimes.fajrIqamah },
        { name: 'Dhuhr', time: todayTimes.dhuhrIqamah },
        { name: 'Asr', time: todayTimes.asrIqamah },
        { name: 'Maghrib', time: todayTimes.maghribIqamah },
        { name: 'Isha', time: todayTimes.ishaIqamah }
    ];
    
    for (let prayer of prayers) {
        const prayerTime24 = convertTo24Hour(prayer.time);
        const [hours, minutes] = prayerTime24.split(':');
        const prayerMinutes = parseInt(hours) * 60 + parseInt(minutes);
        
        if (prayerMinutes > currentTime) {
            return { name: prayer.name, time: prayer.time, minutes: prayerMinutes };
        }
    }
    
    // If no prayer today, get tomorrow's Fajr
    const tomorrowDay = currentDay === 30 ? 1 : currentDay + 1;
    const tomorrowTimes = prayerTimesData[tomorrowDay];
    if (tomorrowTimes) {
        const fajrTime24 = convertTo24Hour(tomorrowTimes.fajrIqamah);
        const [hours, minutes] = fajrTime24.split(':');
        const prayerMinutes = parseInt(hours) * 60 + parseInt(minutes) + (24 * 60); // Add 24 hours
        return { name: 'Fajr', time: tomorrowTimes.fajrIqamah, minutes: prayerMinutes };
    }
    
    return null;
}

function updateNextPrayer() {
    const nextPrayer = getNextPrayer();
    
    if (nextPrayer) {
        document.getElementById('next-prayer-name').textContent = nextPrayer.name;
        
        const now = new Date();
        const currentMinutes = now.getHours() * 60 + now.getMinutes();
        const timeUntil = nextPrayer.minutes - currentMinutes;
        
        if (timeUntil > 0) {
            const hours = Math.floor(timeUntil / 60);
            const minutes = timeUntil % 60;
            document.getElementById('time-remaining').textContent = 
                `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:00`;
        }
    }
}

function updateClock() {
    updateNextPrayer();
    
    // Update every minute
    setTimeout(updateClock, 60000);
}

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    displayPrayerTimes();
    updateClock();
});

// Update prayer times every hour in case the day changes
setInterval(displayPrayerTimes, 3600000);
