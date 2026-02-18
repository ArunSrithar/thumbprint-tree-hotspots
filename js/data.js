/**
 * Hotspot Data Configuration
 *
 * @description Central data structure for all hotspots
 * @author Development Team
 */

// ===== HOTSPOT DATA CONFIGURATION =====
/**
 * Central data structure for all hotspots.
 *
 * @type {Array<Object>}
 * @structure {
 *   id: {number} - Unique identifier for each hotspot
 *   position: {Object} - CSS positioning (top/left percentages)
 *   message: {string} - Quote text to display in popover
 *   author: {string} - Person's name and title
 * }
 *
 * @example To add a new hotspot:
 * {
 *   id: 10,
 *   position: { top: "60%", left: "80%" },
 *   message: "Your inspiring quote here!",
 *   author: "Name, Title"
 * }
 *
 * @example To change position:
 * Change position: { top: "30%", left: "50%" }
 *
 * @example To update message:
 * Change message: "New inspirational quote"
 */
const hotspotsData = [
  {
    id: 1,
    position: { top: "52%", left: "20.7%" },
    message:
      "May your love story be as beautiful and enduring as this tree's growth.",
    author: "Priya & Raj, College Friends",
  },
  {
    id: 2,
    position: { top: "44.7%", left: "21.2%" },
    message:
      "Wishing you both a lifetime of happiness and countless adventures together!",
    author: "Aunt Meera & Uncle Suresh",
  },
  {
    id: 3,
    position: { top: "39.7%", left: "21.5%" },
    message:
      "From childhood playmates to wedding witnesses - so proud of you both!",
    author: "Kavya & Family",
  },
  {
    id: 4,
    position: { top: "34%", left: "26.4%" },
    message:
      "Your journey together has just begun, and it's going to be amazing!",
    author: "The Sharma Family",
  },
  {
    id: 5,
    position: { top: "33%", left: "28.3%" },
    message:
      "Like branches reaching for the sky, may your love continue to grow.",
    author: "Cousin Arjun & Deepika",
  },
  {
    id: 6,
    position: { top: "40%", left: "28%" },
    message:
      "Perfect match made in heaven! Congratulations to the happy couple.",
    author: "Mom & Dad (Roki's Parents)",
  },
  {
    id: 7,
    position: { top: "25.5%", left: "26.4%" },
    message: "Two hearts becoming one, creating a love that will last forever.",
    author: "Grandmother Lakshmi",
  },
  {
    id: 8,
    position: { top: "25.5%", left: "29%" },
    message:
      "May your marriage be filled with laughter, joy, and endless love.",
    author: "The Office Team",
  },
  {
    id: 9,
    position: { top: "23%", left: "31.2%" },
    message: "Seeing you both so happy brings tears of joy to our eyes.",
    author: "Amma & Appa (Sathya's Parents)",
  },
  {
    id: 10,
    position: { top: "19.5%", left: "33.5%" },
    message: "May every day of your marriage be as special as today!",
    author: "Childhood Friend Ravi",
  },
  {
    id: 11,
    position: { top: "15.3%", left: "33.5%" },
    message: "Your love story inspires everyone around you. Congratulations!",
    author: "Neighbor Mrs. Patel",
  },
  {
    id: 12,
    position: { top: "14.16%", left: "34.89%" },
    message:
      "From first meeting to 'I do' - what a beautiful journey to witness!",
    author: "Maid of Honor Sneha",
  },
  {
    id: 13,
    position: { top: "14.6%", left: "37.06%" },
    message: "Brother, you found your perfect match. So happy for you both!",
    author: "Best Man Vikram",
  },
  {
    id: 14,
    position: { top: "12.21%", left: "37.06%" },
    message:
      "May your love be modern enough to survive the times, and old-fashioned enough to last forever.",
    author: "Uncle Rajesh & Aunt Sita",
  },

  // // Mid-Level Left Branches
  {
    id: 15,
    position: { top: "7.61%", left: "45.72%" },
    message: "Two beautiful souls becoming one beautiful family. Blessings!",
    author: "Family Priest",
  },
  {
    id: 16,
    position: { top: "5.66%", left: "43.83%" },
    message:
      "Your wedding day marks the beginning of a wonderful adventure together.",
    author: "High School Friends Group",
  },
  {
    id: 17,
    position: { top: "6.99%", left: "42.44%" },
    message:
      "Love brought you together, and love will keep you strong forever.",
    author: "Yoga Class Squad",
  },

  // Mid-Level Center Branches
  {
    id: 18,
    position: { top: "6.81%", left: "40.67%" },
    message:
      "Wishing you a marriage filled with understanding, respect, and endless love.",
    author: "Cousin Sister Ananya",
  },
  {
    id: 19,
    position: { top: "4.78%", left: "49.17%" },
    message:
      "May your new life together be everything you've dreamed of and more.",
    author: "Grandfather's Blessings",
  },
  {
    id: 20,
    position: { top: "3.72%", left: "50.39%" },
    message:
      "Two families becoming one, creating bonds that will last generations.",
    author: "Extended Family",
  },

  // // Mid-Level Right Branches
  {
    id: 21,
    position: { top: "1.86%", left: "53%" },
    message:
      "Your love shines brighter than any star in the sky. Congratulations!",
    author: "Travel Buddy Couples",
  },
  {
    id: 22,
    position: { top: "3.19%", left: "54.61%" },
    message: "May every year together be better than the one before.",
    author: "Cooking Class Friends",
  },
  {
    id: 23,
    position: { top: "5.66%", left: "54.94%" },
    message: "Here's to love, laughter, and happily ever after!",
    author: "Photography Friend Kiran",
  },

  // // Lower Left Branches
  {
    id: 24,
    position: { top: "5.58%", left: "58.78%" },
    message:
      "Like this tree's strong roots, may your marriage be built on a foundation of trust.",
    author: "Mentor & Guide Prof. Kumar",
  },
  {
    id: 25,
    position: { top: "6.19%", left: "61%" },
    message:
      "Seeing two of our favorite people find happiness together makes our hearts full.",
    author: "Couple Friends Nisha & Rohit",
  },
  {
    id: 26,
    position: { top: "7.52%", left: "63.11%" },
    message:
      "Your friendship has blossomed into the most beautiful love story.",
    author: "College Roommate Divya",
  },

  // // Lower Center Branches
  {
    id: 27,
    position: { top: "14.78%", left: "63.72%" },
    message: "May your home be filled with love, laughter, and happy memories.",
    author: "Neighbors The Kumars",
  },
  {
    id: 28,
    position: { top: "15.31%", left: "66.83%" },
    message: "Congratulations on finding your forever person!",
    author: "Gym Buddy Rahul",
  },

  // Lower Right Branches
  {
    id: 29,
    position: { top: "18.23%", left: "69.89%" },
    message: "Wishing you both endless joy and prosperity in your new journey.",
    author: "Boss & Colleagues",
  },
  {
    id: 30,
    position: { top: "22.65%", left: "70.83%" },
    message: "May your marriage be everything you've dreamed of and more!",
    author: "Dance Class Friends",
  },
  {
    id: 31,
    position: { top: "24.16%", left: "72.78%" },
    message: "Your love is an inspiration to all of us. Congratulations!",
    author: "Book Club Members",
  },
  {
    id: 32,
    position: { top: "27.35%", left: "76.39%" },
    message: "May your bond grow stronger with each passing day.",
    author: "Cousin Brother Arun",
  },

  // // Bottom Level Branches
  {
    id: 33,
    position: { top: "29.56%", left: "78%" },
    message: "Here's to a lifetime of love, adventure, and happiness together!",
    author: "Travel Group Friends",
  },
  {
    id: 34,
    position: { top: "32.21%", left: "78.5%" },
    message: "Your wedding day is just the beginning of a beautiful story.",
    author: "Childhood Neighbor Aunty",
  },
  {
    id: 35,
    position: { top: "35.22%", left: "79.22%" },
    message:
      "Wishing you both a marriage as strong and beautiful as this tree.",
    author: "Church Community",
  },
  {
    id: 36,
    position: { top: "39.29%", left: "79.17%" },
    message: "May your love continue to bloom through all seasons of life.",
    author: "School Teacher Mrs. Rao",
  },
  {
    id: 37,
    position: { top: "44.25%", left: "75.5%" },
    message: "Your happiness today fills our hearts with so much joy!",
    author: "Extended Cousins",
  },
  {
    id: 38,
    position: { top: "47.88%", left: "79.33%" },
    message: "Congratulations on your perfect match! So happy for you both.",
    author: "Cricket Team Buddies",
  },
  {
    id: 39,
    position: { top: "54.16%", left: "79.33%" },
    message: "Congratulations on your perfect match! So happy for you both.",
    author: "Cricket Team Buddies",
  },
  {
    id: 40,
    position: { top: "35.22%", left: "66.56%" },
    message: "Congratulations on your perfect match! So happy for you both.",
    author: "Cricket Team Buddies",
  },
  {
    id: 41,
    position: { top: "64.69%", left: "71.72%" },
    message: "Congratulations on your perfect match! So happy for you both.",
    author: "Cricket Team Buddies",
  },
];
