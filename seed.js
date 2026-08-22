require("dotenv").config();
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const Property = require("./models/Property");
const Developer = require("./models/Developer");

const img = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1600&q=85`;

async function seed() {
  let mongoServer;
  try {
    mongoServer = await MongoMemoryServer.create({
      instance: {
        storageEngine: "ephemeralForTest",
        port: undefined,
      },
      binary: {
        downloadDir: "C:\\mongodb-binaries",
      }
    });
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);

  await Property.deleteMany({});
  await Developer.deleteMany({});

  const properties = await Property.insertMany([
    {
      title: "The Azure Crest Villa",
      description: "A private architectural residence with panoramic water views, an infinity pool and hotel-grade entertaining spaces.",
      price: 4250000, location: "Palm Jumeirah, Dubai", propertyType: "Villa",
      bedrooms: 5, bathrooms: 6, sqft: 7200,
      images: [img("photo-1600607687920-4e2a09cf159d"), img("photo-1600607687939-ce8a6c25118c")],
      status: "Available", featured: true
    },
    {
      title: "Noir Sky Penthouse",
      description: "A refined penthouse with sculptural interiors, private lift access and skyline views.",
      price: 3100000, location: "Downtown Dubai", propertyType: "Penthouse",
      bedrooms: 4, bathrooms: 4, sqft: 4100,
      images: [img("photo-1600607688969-a5bfcd646154"), img("photo-1600607688969-9c1c1e5e8a6b")],
      status: "Available", featured: true
    },
    {
      title: "Maison Royale Residence",
      description: "Contemporary family living with generous gardens, natural stone finishes and a private cinema.",
      price: 1950000, location: "Al Barsha, Dubai", propertyType: "Villa",
      bedrooms: 4, bathrooms: 5, sqft: 5200,
      images: [img("photo-1600566753086-00f18fb6b3ea"), img("photo-1600210492486-724fe5c67fb0")],
      status: "Available", featured: true
    },
    {
      title: "Lumen Heights Apartment",
      description: "Light-filled luxury apartment in a landmark tower with concierge and wellness amenities.",
      price: 1350000, location: "Business Bay, Dubai", propertyType: "Apartment",
      bedrooms: 3, bathrooms: 3, sqft: 2350,
      images: [img("photo-1600607687920-4e2a09cf159d")],
      status: "Available"
    },
    {
      title: "The Meridian Office Collection",
      description: "Premium fitted commercial floors designed for private wealth and professional services firms.",
      price: 2850000, location: "DIFC, Dubai", propertyType: "Commercial",
      bedrooms: 0, bathrooms: 3, sqft: 3800,
      images: [img("photo-1497366811353-6870744d04b2")],
      status: "Available"
    },
    {
      title: "Elysian Marina Villa",
      description: "Waterfront entertaining, serene private suites and seamless indoor-outdoor living.",
      price: 5200000, location: "Dubai Marina, Dubai", propertyType: "Villa",
      bedrooms: 6, bathrooms: 7, sqft: 8400,
      images: [img("photo-1600566753190-17f0baa2a6c3")],
      status: "Sold"
    }
  ]);

  const devs = await Developer.insertMany([
    {
      name: "Skyline Urban Group",
      logoUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=500&q=80",
      description: "A vertically integrated developer shaping landmark urban residences with hospitality-grade service.",
      totalProjectsCompleted: 48, activeProjects: 7,
      flagshipProjects: ["Skyline One", "The Meridian", "Crown District"],
      featuredProjects: [properties[0]._id, properties[3]._id],
      website: "https://example.com"
    },
    {
      name: "Prestige Living",
      logoUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=500&q=80",
      description: "An international residential developer focused on timeless architecture, privacy and long-term value.",
      totalProjectsCompleted: 31, activeProjects: 5,
      flagshipProjects: ["Elysian Marina", "Maison Royale", "The Atelier"],
      featuredProjects: [properties[2]._id, properties[5]._id],
      website: "https://example.com"
    }
  ]);

  await Property.updateMany(
    { _id: { $in: [properties[0]._id, properties[3]._id] } },
    { developerId: devs[0]._id }
  );
  await Property.updateMany(
    { _id: { $in: [properties[2]._id, properties[5]._id] } },
    { developerId: devs[1]._id }
  );

    console.log("Database seeded.");
    await mongoose.disconnect();
  } catch (err) {
    console.error(err);
    if (mongoServer) await mongoServer.stop();
    process.exit(1);
  }
}

seed();
