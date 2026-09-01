import { ContactInfo, Event, GalleryImage } from "@/types";

export const EVENTS: Event[] = [
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: "1",
    url: "https://picsum.photos/id/20/600/600",
    title: "Lab Experiments",
    category: "Camp",
  },
  {
    id: "2",
    url: "https://picsum.photos/id/28/600/600",
    title: "Forest Trail",
    category: "Camp",
  },
  {
    id: "3",
    url: "https://picsum.photos/id/104/600/600",
    title: "Abstract Art",
    category: "Competition",
  },
  {
    id: "4",
    url: "https://picsum.photos/id/106/600/600",
    title: "Sunset View",
    category: "Other",
  },
  {
    id: "5",
    url: "https://picsum.photos/id/175/600/600",
    title: "Telescope",
    category: "Camp",
  },
  {
    id: "6",
    url: "https://picsum.photos/id/212/600/600",
    title: "Group Photo",
    category: "Camp",
  },
  {
    id: "7",
    url: "https://picsum.photos/id/250/600/600",
    title: "Sketching",
    category: "Competition",
  },
  {
    id: "8",
    url: "https://picsum.photos/id/301/600/600",
    title: "River Clean Drive",
    category: "Other",
  },
];

export const CONTACT_INFO: ContactInfo = {
  person: "Sanjay Bhandari (Coordinator)",
  phone: ["+91 98697 05166"],
  email: "sahabhag123@gmail.com",
  locations: [
    {
      name: "Devrukh Ashram",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.679366579044!2d73.6186!3d17.0697!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1c3b1a1a1a1a1%3A0x1a1a1a1a1a1a1a1a!2sDevrukh!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    },
    {
      name: "Sangameshwar Site",
      mapUrl:
        "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3785.679366579044!2d73.55!3d17.15!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1c3b1a1a1a1a1%3A0x1a1a1a1a1a1a1a1a!2sSangameshwar!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
    },
  ],
};
