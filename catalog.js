// Public column definitions and synthetic examples.
const catalog = {
  "sectors": [
    {
      "id": "furniture-manufacturing",
      "name": "Furniture manufacturing",
      "family": "factory",
      "item": "oak dining chairs",
      "first": [
        "Finish",
        "Natural oil"
      ],
      "second": [
        "Seat fabric",
        "Olive linen"
      ]
    },
    {
      "id": "garment-manufacturing",
      "name": "Garment manufacturing",
      "family": "factory",
      "item": "embroidered uniforms",
      "first": [
        "Fabric weight",
        "180 gsm"
      ],
      "second": [
        "Size range",
        "XS to XL"
      ]
    },
    {
      "id": "packaging",
      "name": "Packaging",
      "family": "factory",
      "item": "printed cartons",
      "first": [
        "Board grade",
        "E flute"
      ],
      "second": [
        "Die line",
        "BX-28 revision C"
      ]
    },
    {
      "id": "metal-fabrication",
      "name": "Metal fabrication",
      "family": "factory",
      "item": "powder-coated brackets",
      "first": [
        "Drawing revision",
        "F7 revision B"
      ],
      "second": [
        "Coating",
        "Black matte"
      ]
    },
    {
      "id": "commercial-printing",
      "name": "Commercial printing",
      "family": "factory",
      "item": "training manuals",
      "first": [
        "Page count",
        "84 pages"
      ],
      "second": [
        "Binding",
        "Wire bound"
      ]
    },
    {
      "id": "textile-mills",
      "name": "Textile mills",
      "family": "factory",
      "item": "dyed cotton rolls",
      "first": [
        "Shade lot",
        "Indigo 42"
      ],
      "second": [
        "Roll width",
        "150 cm"
      ]
    },
    {
      "id": "footwear-manufacturing",
      "name": "Footwear manufacturing",
      "family": "factory",
      "item": "leather sandals",
      "first": [
        "Last code",
        "LS-14"
      ],
      "second": [
        "Sole colour",
        "Sand"
      ]
    },
    {
      "id": "electronics-assembly",
      "name": "Electronics assembly",
      "family": "factory",
      "item": "sensor boards",
      "first": [
        "Board revision",
        "R4"
      ],
      "second": [
        "Test fixture",
        "Jig 12"
      ]
    },
    {
      "id": "ceramics",
      "name": "Ceramics",
      "family": "factory",
      "item": "glazed dinner plates",
      "first": [
        "Glaze",
        "Sea green"
      ],
      "second": [
        "Kiln lot",
        "KL-09"
      ]
    },
    {
      "id": "sign-making",
      "name": "Sign making",
      "family": "factory",
      "item": "acrylic store signs",
      "first": [
        "Art file",
        "Frontage v3"
      ],
      "second": [
        "Panel width",
        "1800 mm"
      ]
    },
    {
      "id": "electrical-wholesale",
      "name": "Electrical wholesale",
      "family": "trade",
      "item": "cable drums",
      "first": [
        "Cable gauge",
        "4 sq mm"
      ],
      "second": [
        "Drum length",
        "100 m"
      ]
    },
    {
      "id": "building-supplies",
      "name": "Building supplies",
      "family": "trade",
      "item": "floor tile boxes",
      "first": [
        "Tile size",
        "600 by 600 mm"
      ],
      "second": [
        "Shade code",
        "Ash 07"
      ]
    },
    {
      "id": "auto-parts",
      "name": "Auto parts",
      "family": "trade",
      "item": "brake pad sets",
      "first": [
        "Fitment code",
        "AX-41"
      ],
      "second": [
        "Pack unit",
        "Axle set"
      ]
    },
    {
      "id": "office-supplies",
      "name": "Office supplies",
      "family": "trade",
      "item": "printer cartridges",
      "first": [
        "Printer family",
        "MX series"
      ],
      "second": [
        "Yield tier",
        "High capacity"
      ]
    },
    {
      "id": "food-distribution",
      "name": "Food distribution",
      "family": "trade",
      "item": "rice sacks",
      "first": [
        "Pack size",
        "25 kg"
      ],
      "second": [
        "Lot code",
        "RC-114"
      ]
    },
    {
      "id": "chemical-distribution",
      "name": "Chemical distribution",
      "family": "trade",
      "item": "sealed paint pails",
      "first": [
        "Colour base",
        "Base B"
      ],
      "second": [
        "Pack volume",
        "10 L"
      ]
    },
    {
      "id": "it-distribution",
      "name": "IT distribution",
      "family": "trade",
      "item": "business laptops",
      "first": [
        "Configuration",
        "16 GB RAM"
      ],
      "second": [
        "Warranty tier",
        "Onsite"
      ]
    },
    {
      "id": "book-distribution",
      "name": "Book distribution",
      "family": "trade",
      "item": "school atlases",
      "first": [
        "Edition",
        "Revised edition"
      ],
      "second": [
        "Language",
        "English"
      ]
    },
    {
      "id": "home-furnishings",
      "name": "Home furnishings",
      "family": "trade",
      "item": "curtain sets",
      "first": [
        "Drop length",
        "210 cm"
      ],
      "second": [
        "Panel count",
        "Pair"
      ]
    },
    {
      "id": "sports-equipment",
      "name": "Sports equipment",
      "family": "trade",
      "item": "training kits",
      "first": [
        "Kit level",
        "Junior"
      ],
      "second": [
        "Contents list",
        "Bundle 3"
      ]
    },
    {
      "id": "construction",
      "name": "Construction",
      "family": "project",
      "item": "office fit-out zones",
      "first": [
        "Site zone",
        "West wing"
      ],
      "second": [
        "Work package",
        "Partitions"
      ]
    },
    {
      "id": "interior-design",
      "name": "Interior design",
      "family": "project",
      "item": "guest room concepts",
      "first": [
        "Room type",
        "Deluxe"
      ],
      "second": [
        "Design issue",
        "Concept 02"
      ]
    },
    {
      "id": "solar-installation",
      "name": "Solar installation",
      "family": "project",
      "item": "rooftop installations",
      "first": [
        "Roof block",
        "Block D"
      ],
      "second": [
        "Survey ID",
        "SV-91"
      ]
    },
    {
      "id": "architecture",
      "name": "Architecture",
      "family": "project",
      "item": "floor plan packages",
      "first": [
        "Plan issue",
        "P03"
      ],
      "second": [
        "Building level",
        "Podium"
      ]
    },
    {
      "id": "website-development",
      "name": "Website development",
      "family": "project",
      "item": "storefront builds",
      "first": [
        "Platform",
        "Shopify"
      ],
      "second": [
        "Release scope",
        "Store launch"
      ]
    },
    {
      "id": "mobile-app-development",
      "name": "Mobile app development",
      "family": "project",
      "item": "app releases",
      "first": [
        "Platform",
        "Android"
      ],
      "second": [
        "Build track",
        "Closed testing"
      ]
    },
    {
      "id": "event-planning",
      "name": "Event planning",
      "family": "project",
      "item": "conference sessions",
      "first": [
        "Venue hall",
        "Orchid"
      ],
      "second": [
        "Run sheet",
        "Version 6"
      ]
    },
    {
      "id": "video-production",
      "name": "Video production",
      "family": "project",
      "item": "product videos",
      "first": [
        "Aspect ratio",
        "Vertical"
      ],
      "second": [
        "Edit round",
        "Rough cut 2"
      ]
    },
    {
      "id": "landscaping",
      "name": "Landscaping",
      "family": "project",
      "item": "courtyard upgrades",
      "first": [
        "Plot ID",
        "North court"
      ],
      "second": [
        "Planting plan",
        "Plan L2"
      ]
    },
    {
      "id": "commercial-photography",
      "name": "Commercial photography",
      "family": "project",
      "item": "catalogue shoots",
      "first": [
        "Shot list",
        "Autumn range"
      ],
      "second": [
        "Usage",
        "Online catalogue"
      ]
    },
    {
      "id": "seo-agencies",
      "name": "SEO agencies",
      "family": "service",
      "item": "monthly SEO retainers",
      "first": [
        "Site section",
        "Product pages"
      ],
      "second": [
        "Target market",
        "India"
      ]
    },
    {
      "id": "it-support",
      "name": "IT support",
      "family": "service",
      "item": "managed support plans",
      "first": [
        "Coverage",
        "Weekdays"
      ],
      "second": [
        "Device group",
        "Workstations"
      ]
    },
    {
      "id": "cleaning-services",
      "name": "Cleaning services",
      "family": "service",
      "item": "office cleaning plans",
      "first": [
        "Service zone",
        "Lobby"
      ],
      "second": [
        "Shift",
        "Evening"
      ]
    },
    {
      "id": "equipment-maintenance",
      "name": "Equipment maintenance",
      "family": "service",
      "item": "maintenance contracts",
      "first": [
        "Asset group",
        "Compressors"
      ],
      "second": [
        "Service cycle",
        "Monthly"
      ]
    },
    {
      "id": "marketing-agencies",
      "name": "Marketing agencies",
      "family": "service",
      "item": "campaign retainers",
      "first": [
        "Channel",
        "Search ads"
      ],
      "second": [
        "Objective",
        "Qualified calls"
      ]
    },
    {
      "id": "design-studios",
      "name": "Design studios",
      "family": "service",
      "item": "design subscriptions",
      "first": [
        "Asset type",
        "Campaign creative"
      ],
      "second": [
        "Review queue",
        "Brand team"
      ]
    },
    {
      "id": "training-providers",
      "name": "Training providers",
      "family": "service",
      "item": "monthly coaching plans",
      "first": [
        "Cohort",
        "Team B"
      ],
      "second": [
        "Delivery mode",
        "Live online"
      ]
    },
    {
      "id": "coworking-spaces",
      "name": "Coworking spaces",
      "family": "service",
      "item": "dedicated desk plans",
      "first": [
        "Floor",
        "Level 3"
      ],
      "second": [
        "Access tier",
        "Weekdays"
      ]
    },
    {
      "id": "courier-services",
      "name": "Courier services",
      "family": "service",
      "item": "monthly pickup plans",
      "first": [
        "Route",
        "North loop"
      ],
      "second": [
        "Pickup window",
        "Morning"
      ]
    },
    {
      "id": "property-management",
      "name": "Property management",
      "family": "service",
      "item": "building management plans",
      "first": [
        "Property block",
        "Tower A"
      ],
      "second": [
        "Service tier",
        "Shared areas"
      ]
    },
    {
      "id": "corrugated-boxes",
      "name": "Corrugated boxes",
      "family": "factory",
      "item": "shipping cases",
      "first": [
        "Flute type",
        "BC double wall"
      ],
      "second": [
        "Bundle count",
        "20 cases"
      ]
    },
    {
      "id": "precision-machining",
      "name": "Precision machining",
      "family": "factory",
      "item": "turned bushes",
      "first": [
        "Drawing code",
        "TB-17"
      ],
      "second": [
        "Tolerance band",
        "H7"
      ]
    },
    {
      "id": "plastic-moulding",
      "name": "Plastic moulding",
      "family": "factory",
      "item": "injection moulded caps",
      "first": [
        "Mould cavity",
        "Cavity 3"
      ],
      "second": [
        "Colour code",
        "Blue 41"
      ]
    },
    {
      "id": "print-labels",
      "name": "Print labels",
      "family": "factory",
      "item": "adhesive label rolls",
      "first": [
        "Roll direction",
        "Outside wound"
      ],
      "second": [
        "Core width",
        "76 mm"
      ]
    },
    {
      "id": "modular-kitchens",
      "name": "Modular kitchens",
      "family": "factory",
      "item": "base cabinets",
      "first": [
        "Cabinet code",
        "B600"
      ],
      "second": [
        "Shutter finish",
        "Sage laminate"
      ]
    },
    {
      "id": "led-lighting",
      "name": "LED lighting",
      "family": "factory",
      "item": "recessed luminaires",
      "first": [
        "Trim profile",
        "Round white"
      ],
      "second": [
        "Light colour",
        "Warm white"
      ]
    },
    {
      "id": "paper-converting",
      "name": "Paper converting",
      "family": "factory",
      "item": "notebook sets",
      "first": [
        "Ruling",
        "Square grid"
      ],
      "second": [
        "Sheet count",
        "96 leaves"
      ]
    },
    {
      "id": "rubber-products",
      "name": "Rubber products",
      "family": "factory",
      "item": "rubber gaskets",
      "first": [
        "Profile",
        "Flat ring"
      ],
      "second": [
        "Compound",
        "R-18"
      ]
    },
    {
      "id": "leather-goods",
      "name": "Leather goods",
      "family": "factory",
      "item": "wallets",
      "first": [
        "Hide grade",
        "Full grain"
      ],
      "second": [
        "Lining",
        "Grey cotton"
      ]
    },
    {
      "id": "industrial-pumps",
      "name": "Industrial pumps",
      "family": "factory",
      "item": "pump assemblies",
      "first": [
        "Model",
        "PX-40"
      ],
      "second": [
        "Base frame",
        "Frame B"
      ]
    },
    {
      "id": "custom-jewellery",
      "name": "Custom jewellery",
      "family": "factory",
      "item": "engraved pendants",
      "first": [
        "Design code",
        "Moon 04"
      ],
      "second": [
        "Chain option",
        "Pendant only"
      ]
    },
    {
      "id": "commercial-bakeries",
      "name": "Commercial bakeries",
      "family": "factory",
      "item": "bread trays",
      "first": [
        "Loaf size",
        "400 g"
      ],
      "second": [
        "Tray count",
        "12 loaves"
      ]
    },
    {
      "id": "window-fabrication",
      "name": "Window fabrication",
      "family": "factory",
      "item": "aluminium window sets",
      "first": [
        "Opening ID",
        "W-24"
      ],
      "second": [
        "Frame colour",
        "Graphite"
      ]
    },
    {
      "id": "bicycle-assembly",
      "name": "Bicycle assembly",
      "family": "factory",
      "item": "commuter bicycles",
      "first": [
        "Frame size",
        "Medium"
      ],
      "second": [
        "Gear set",
        "Seven speed"
      ]
    },
    {
      "id": "candle-making",
      "name": "Candle making",
      "family": "factory",
      "item": "scented jars",
      "first": [
        "Jar size",
        "180 ml"
      ],
      "second": [
        "Fragrance",
        "Cedar"
      ]
    },
    {
      "id": "industrial-fasteners",
      "name": "Industrial fasteners",
      "family": "trade",
      "item": "bolt cartons",
      "first": [
        "Thread size",
        "M10"
      ],
      "second": [
        "Length",
        "40 mm"
      ]
    },
    {
      "id": "mobile-accessories",
      "name": "Mobile accessories",
      "family": "trade",
      "item": "phone cases",
      "first": [
        "Device family",
        "Model P"
      ],
      "second": [
        "Case finish",
        "Frosted"
      ]
    },
    {
      "id": "lighting-distribution",
      "name": "Lighting distribution",
      "family": "trade",
      "item": "track light kits",
      "first": [
        "Track system",
        "Series K"
      ],
      "second": [
        "Finish",
        "Matte black"
      ]
    },
    {
      "id": "hotel-supplies",
      "name": "Hotel supplies",
      "family": "trade",
      "item": "bath towel bundles",
      "first": [
        "Towel weight",
        "550 gsm"
      ],
      "second": [
        "Bundle size",
        "Six towels"
      ]
    },
    {
      "id": "plumbing-wholesale",
      "name": "Plumbing wholesale",
      "family": "trade",
      "item": "tap sets",
      "first": [
        "Mount type",
        "Deck mounted"
      ],
      "second": [
        "Surface",
        "Brushed steel"
      ]
    },
    {
      "id": "agricultural-machinery-parts",
      "name": "Agricultural machinery parts",
      "family": "trade",
      "item": "drive belts",
      "first": [
        "Machine series",
        "Harvester 8"
      ],
      "second": [
        "Belt profile",
        "B42"
      ]
    },
    {
      "id": "toy-distribution",
      "name": "Toy distribution",
      "family": "trade",
      "item": "construction sets",
      "first": [
        "Set number",
        "Blocks 24"
      ],
      "second": [
        "Box language",
        "English"
      ]
    },
    {
      "id": "audio-equipment",
      "name": "Audio equipment",
      "family": "trade",
      "item": "wireless microphone kits",
      "first": [
        "Receiver series",
        "RX-2"
      ],
      "second": [
        "Kit type",
        "Dual handheld"
      ]
    },
    {
      "id": "pet-supplies",
      "name": "Pet supplies",
      "family": "trade",
      "item": "pet beds",
      "first": [
        "Bed size",
        "Large"
      ],
      "second": [
        "Cover finish",
        "Charcoal"
      ]
    },
    {
      "id": "tyre-distribution",
      "name": "Tyre distribution",
      "family": "trade",
      "item": "fleet tyres",
      "first": [
        "Tyre size",
        "215-75"
      ],
      "second": [
        "Tread series",
        "Road 7"
      ]
    },
    {
      "id": "restaurant-equipment",
      "name": "Restaurant equipment",
      "family": "trade",
      "item": "prep tables",
      "first": [
        "Table width",
        "1500 mm"
      ],
      "second": [
        "Shelf option",
        "Lower shelf"
      ]
    },
    {
      "id": "tea-wholesale",
      "name": "Tea wholesale",
      "family": "trade",
      "item": "tea chests",
      "first": [
        "Garden lot",
        "Hill 23"
      ],
      "second": [
        "Grade",
        "Leaf blend A"
      ]
    },
    {
      "id": "stationery-wholesale",
      "name": "Stationery wholesale",
      "family": "trade",
      "item": "pen boxes",
      "first": [
        "Ink colour",
        "Blue"
      ],
      "second": [
        "Box count",
        "50 pens"
      ]
    },
    {
      "id": "sanitaryware-distribution",
      "name": "Sanitaryware distribution",
      "family": "trade",
      "item": "basin sets",
      "first": [
        "Basin series",
        "Curve 50"
      ],
      "second": [
        "Mounting",
        "Wall hung"
      ]
    },
    {
      "id": "coffee-equipment",
      "name": "Coffee equipment",
      "family": "trade",
      "item": "burr grinders",
      "first": [
        "Grinder series",
        "G60"
      ],
      "second": [
        "Hopper size",
        "One litre"
      ]
    },
    {
      "id": "erp-implementation",
      "name": "ERP implementation",
      "family": "project",
      "item": "module rollouts",
      "first": [
        "Module",
        "Purchasing"
      ],
      "second": [
        "Migration wave",
        "Wave 2"
      ]
    },
    {
      "id": "crm-implementation",
      "name": "CRM implementation",
      "family": "project",
      "item": "sales team deployments",
      "first": [
        "Pipeline",
        "Channel sales"
      ],
      "second": [
        "Data source",
        "Legacy workbook"
      ]
    },
    {
      "id": "cloud-migration",
      "name": "Cloud migration",
      "family": "project",
      "item": "application migrations",
      "first": [
        "Workload",
        "Order portal"
      ],
      "second": [
        "Target environment",
        "Production"
      ]
    },
    {
      "id": "api-integration",
      "name": "API integration",
      "family": "project",
      "item": "connector builds",
      "first": [
        "Source system",
        "Order desk"
      ],
      "second": [
        "Event",
        "Shipment confirmation"
      ]
    },
    {
      "id": "ai-automation-projects",
      "name": "AI automation projects",
      "family": "project",
      "item": "workflow pilots",
      "first": [
        "Process",
        "Ticket routing"
      ],
      "second": [
        "Approval gate",
        "Supervisor review"
      ]
    },
    {
      "id": "ecommerce-development",
      "name": "Ecommerce development",
      "family": "project",
      "item": "store migrations",
      "first": [
        "Storefront",
        "India retail"
      ],
      "second": [
        "Import batch",
        "Catalogue 02"
      ]
    },
    {
      "id": "ux-research",
      "name": "UX research",
      "family": "project",
      "item": "usability studies",
      "first": [
        "Participant group",
        "New users"
      ],
      "second": [
        "Study round",
        "Round B"
      ]
    },
    {
      "id": "brand-identity-design",
      "name": "Brand identity design",
      "family": "project",
      "item": "brand identity kits",
      "first": [
        "Identity system",
        "Retail range"
      ],
      "second": [
        "Approval round",
        "Direction 2"
      ]
    },
    {
      "id": "data-analytics-consulting",
      "name": "Data analytics consulting",
      "family": "project",
      "item": "dashboard releases",
      "first": [
        "Data domain",
        "Sales"
      ],
      "second": [
        "Refresh schedule",
        "Daily"
      ]
    },
    {
      "id": "warehouse-fit-outs",
      "name": "Warehouse fit-outs",
      "family": "project",
      "item": "storage aisle installations",
      "first": [
        "Aisle",
        "A07"
      ],
      "second": [
        "Bay layout",
        "Plan 5"
      ]
    },
    {
      "id": "exhibition-stands",
      "name": "Exhibition stands",
      "family": "project",
      "item": "booth builds",
      "first": [
        "Booth code",
        "C12"
      ],
      "second": [
        "Venue zone",
        "Hall 4"
      ]
    },
    {
      "id": "commercial-painting",
      "name": "Commercial painting",
      "family": "project",
      "item": "floor painting contracts",
      "first": [
        "Surface",
        "Interior walls"
      ],
      "second": [
        "Shade code",
        "Stone 12"
      ]
    },
    {
      "id": "office-relocation",
      "name": "Office relocation",
      "family": "project",
      "item": "department moves",
      "first": [
        "Move wave",
        "Friday evening"
      ],
      "second": [
        "Destination",
        "Level 4"
      ]
    },
    {
      "id": "translation-services",
      "name": "Translation services",
      "family": "project",
      "item": "translation batches",
      "first": [
        "Locale",
        "Malayalam"
      ],
      "second": [
        "Glossary version",
        "Terms 03"
      ]
    },
    {
      "id": "corporate-training-projects",
      "name": "Corporate training projects",
      "family": "project",
      "item": "workshop deliveries",
      "first": [
        "Programme",
        "Sales onboarding"
      ],
      "second": [
        "Delivery site",
        "Kochi"
      ]
    },
    {
      "id": "aeo-agencies",
      "name": "AEO agencies",
      "family": "service",
      "item": "answer visibility retainers",
      "first": [
        "Question set",
        "Product comparison"
      ],
      "second": [
        "Market",
        "India English"
      ]
    },
    {
      "id": "paid-search-agencies",
      "name": "Paid search agencies",
      "family": "service",
      "item": "search campaign plans",
      "first": [
        "Campaign group",
        "Non-brand"
      ],
      "second": [
        "Primary event",
        "Qualified enquiry"
      ]
    },
    {
      "id": "content-agencies",
      "name": "Content agencies",
      "family": "service",
      "item": "editorial plans",
      "first": [
        "Content series",
        "Buyer guides"
      ],
      "second": [
        "Review stage",
        "Technical edit"
      ]
    },
    {
      "id": "website-maintenance",
      "name": "Website maintenance",
      "family": "service",
      "item": "site care subscriptions",
      "first": [
        "Site group",
        "Retail sites"
      ],
      "second": [
        "Support tier",
        "Business hours"
      ]
    },
    {
      "id": "cloud-support",
      "name": "Cloud support",
      "family": "service",
      "item": "managed hosting plans",
      "first": [
        "Environment",
        "Production"
      ],
      "second": [
        "Support window",
        "Extended hours"
      ]
    },
    {
      "id": "saas-subscriptions",
      "name": "SaaS subscriptions",
      "family": "service",
      "item": "team subscriptions",
      "first": [
        "Plan",
        "Team"
      ],
      "second": [
        "Billing cycle",
        "Monthly"
      ]
    },
    {
      "id": "bookkeeping-services",
      "name": "Bookkeeping services",
      "family": "service",
      "item": "monthly bookkeeping plans",
      "first": [
        "Ledger group",
        "Retail"
      ],
      "second": [
        "Close cycle",
        "Monthly"
      ]
    },
    {
      "id": "recruitment-agencies",
      "name": "Recruitment agencies",
      "family": "service",
      "item": "hiring retainers",
      "first": [
        "Role family",
        "Engineering"
      ],
      "second": [
        "Hiring round",
        "Team expansion"
      ]
    },
    {
      "id": "fleet-management",
      "name": "Fleet management",
      "family": "service",
      "item": "vehicle support plans",
      "first": [
        "Fleet group",
        "City vans"
      ],
      "second": [
        "Depot",
        "North yard"
      ]
    },
    {
      "id": "equipment-rental",
      "name": "Equipment rental",
      "family": "service",
      "item": "monthly rental contracts",
      "first": [
        "Equipment class",
        "Projectors"
      ],
      "second": [
        "Rental base",
        "City depot"
      ]
    },
    {
      "id": "laundry-services",
      "name": "Laundry services",
      "family": "service",
      "item": "linen collection plans",
      "first": [
        "Linen group",
        "Bed sheets"
      ],
      "second": [
        "Pickup route",
        "East route"
      ]
    },
    {
      "id": "office-catering",
      "name": "Office catering",
      "family": "service",
      "item": "meal subscriptions",
      "first": [
        "Meal slot",
        "Lunch"
      ],
      "second": [
        "Delivery point",
        "Tower B"
      ]
    },
    {
      "id": "language-schools",
      "name": "Language schools",
      "family": "service",
      "item": "monthly language courses",
      "first": [
        "Course level",
        "Intermediate"
      ],
      "second": [
        "Class slot",
        "Saturday"
      ]
    },
    {
      "id": "fitness-studios",
      "name": "Fitness studios",
      "family": "service",
      "item": "group class plans",
      "first": [
        "Membership",
        "Eight classes"
      ],
      "second": [
        "Location",
        "Main studio"
      ]
    },
    {
      "id": "facilities-management",
      "name": "Facilities management",
      "family": "service",
      "item": "site service agreements",
      "first": [
        "Service zone",
        "Common areas"
      ],
      "second": [
        "Coverage",
        "Weekday shifts"
      ]
    }
  ],
  "jobs": [
    {
      "id": "lead-intake",
      "name": "Lead intake",
      "family": "all",
      "owner": "Sales coordinator",
      "info": [
        "Lead source",
        "Website"
      ],
      "measure": [
        "Hours unassigned",
        "5"
      ]
    },
    {
      "id": "quote-approval",
      "name": "Quote approval",
      "family": "all",
      "owner": "Sales manager",
      "info": [
        "Quote revision",
        "R2"
      ],
      "measure": [
        "Discount percent",
        "12"
      ]
    },
    {
      "id": "sales-follow-up",
      "name": "Sales follow-up",
      "family": "all",
      "owner": "Account owner",
      "info": [
        "Last contact",
        "Discovery call"
      ],
      "measure": [
        "Days without reply",
        "8"
      ]
    },
    {
      "id": "deal-handover",
      "name": "Deal handover",
      "family": "all",
      "owner": "Delivery lead",
      "info": [
        "Handover stage",
        "Signed order"
      ],
      "measure": [
        "Missing documents",
        "2"
      ]
    },
    {
      "id": "proposal-review",
      "name": "Proposal review",
      "family": "all",
      "owner": "Commercial lead",
      "info": [
        "Proposal version",
        "V3"
      ],
      "measure": [
        "Days until expiry",
        "2"
      ]
    },
    {
      "id": "payment-follow-up",
      "name": "Payment follow-up",
      "family": "all",
      "owner": "Accounts coordinator",
      "info": [
        "Invoice reference",
        "INV-381"
      ],
      "measure": [
        "Days overdue",
        "9"
      ]
    },
    {
      "id": "customer-onboarding",
      "name": "Customer onboarding",
      "family": "all",
      "owner": "Implementation lead",
      "info": [
        "Welcome stage",
        "Access setup"
      ],
      "measure": [
        "Unfinished steps",
        "3"
      ]
    },
    {
      "id": "sales-qualification",
      "name": "Sales qualification",
      "family": "all",
      "owner": "Business development lead",
      "info": [
        "Buying stage",
        "Supplier review"
      ],
      "measure": [
        "Confirmed criteria",
        "2"
      ]
    },
    {
      "id": "order-amendment",
      "name": "Order amendment",
      "family": "all",
      "owner": "Order manager",
      "info": [
        "Change type",
        "Quantity update"
      ],
      "measure": [
        "Value change percent",
        "18"
      ]
    },
    {
      "id": "customer-escalation",
      "name": "Customer escalation",
      "family": "all",
      "owner": "Service manager",
      "info": [
        "Issue type",
        "Missed commitment"
      ],
      "measure": [
        "Open hours",
        "28"
      ]
    },
    {
      "id": "production-release",
      "name": "Production release",
      "family": "factory",
      "owner": "Production planner",
      "info": [
        "Work order",
        "WO-402"
      ],
      "measure": [
        "Missing prerequisites",
        "1"
      ]
    },
    {
      "id": "material-issue",
      "name": "Material issue",
      "family": "factory",
      "owner": "Stores supervisor",
      "info": [
        "Material lot",
        "LOT-209"
      ],
      "measure": [
        "Short units",
        "8"
      ]
    },
    {
      "id": "first-article-inspection",
      "name": "First article inspection",
      "family": "factory",
      "owner": "Quality inspector",
      "info": [
        "Sample ID",
        "FA-17"
      ],
      "measure": [
        "Failed checks",
        "1"
      ]
    },
    {
      "id": "machine-setup",
      "name": "Machine setup",
      "family": "factory",
      "owner": "Shift lead",
      "info": [
        "Work centre",
        "Line 2"
      ],
      "measure": [
        "Setup minutes",
        "46"
      ]
    },
    {
      "id": "scrap-reporting",
      "name": "Scrap reporting",
      "family": "factory",
      "owner": "Quality engineer",
      "info": [
        "Reason code",
        "Dimension mismatch"
      ],
      "measure": [
        "Rejected units",
        "14"
      ]
    },
    {
      "id": "shift-handover",
      "name": "Shift handover",
      "family": "factory",
      "owner": "Shift supervisor",
      "info": [
        "Shift code",
        "Evening"
      ],
      "measure": [
        "Open stoppages",
        "2"
      ]
    },
    {
      "id": "capacity-booking",
      "name": "Capacity booking",
      "family": "factory",
      "owner": "Production scheduler",
      "info": [
        "Machine group",
        "Cell B"
      ],
      "measure": [
        "Hours requested",
        "11"
      ]
    },
    {
      "id": "rework-authorisation",
      "name": "Rework authorisation",
      "family": "factory",
      "owner": "Quality lead",
      "info": [
        "Defect class",
        "Finish"
      ],
      "measure": [
        "Repeat repairs",
        "2"
      ]
    },
    {
      "id": "downtime-incident",
      "name": "Downtime incident",
      "family": "factory",
      "owner": "Maintenance planner",
      "info": [
        "Stop reason",
        "Drive fault"
      ],
      "measure": [
        "Minutes stopped",
        "53"
      ]
    },
    {
      "id": "work-order-closure",
      "name": "Work order closure",
      "family": "factory",
      "owner": "Production controller",
      "info": [
        "Order status",
        "Final count"
      ],
      "measure": [
        "Unreconciled units",
        "3"
      ]
    },
    {
      "id": "batch-costing-review",
      "name": "Batch costing review",
      "family": "factory",
      "owner": "Cost analyst",
      "info": [
        "Cost version",
        "Standard 02"
      ],
      "measure": [
        "Cost variance percent",
        "7"
      ]
    },
    {
      "id": "supplier-nonconformance",
      "name": "Supplier nonconformance",
      "family": "factory",
      "owner": "Purchasing lead",
      "info": [
        "Supplier batch",
        "SB-571"
      ],
      "measure": [
        "Defective deliveries",
        "3"
      ]
    },
    {
      "id": "final-quality-inspection",
      "name": "Final quality inspection",
      "family": "factory",
      "owner": "Quality supervisor",
      "info": [
        "Inspection plan",
        "QP-08"
      ],
      "measure": [
        "Open defects",
        "1"
      ]
    },
    {
      "id": "output-exception",
      "name": "Output exception",
      "family": "factory",
      "owner": "Line supervisor",
      "info": [
        "Station",
        "Packing"
      ],
      "measure": [
        "Units below plan",
        "12"
      ]
    },
    {
      "id": "dispatch-clearance",
      "name": "Dispatch clearance",
      "family": "factory",
      "owner": "Dispatch lead",
      "info": [
        "Dispatch note",
        "DN-164"
      ],
      "measure": [
        "Missing labels",
        "3"
      ]
    },
    {
      "id": "goods-receipt",
      "name": "Goods receipt",
      "family": "trade",
      "owner": "Receiving clerk",
      "info": [
        "Delivery note",
        "DN-472"
      ],
      "measure": [
        "Missing units",
        "4"
      ]
    },
    {
      "id": "stock-replenishment",
      "name": "Stock replenishment",
      "family": "trade",
      "owner": "Inventory planner",
      "info": [
        "Stock location",
        "Aisle B"
      ],
      "measure": [
        "Available units",
        "16"
      ]
    },
    {
      "id": "stock-cover-review",
      "name": "Stock cover review",
      "family": "trade",
      "owner": "Category manager",
      "info": [
        "Demand period",
        "Last 28 days"
      ],
      "measure": [
        "Days of cover",
        "5"
      ]
    },
    {
      "id": "purchase-authorisation",
      "name": "Purchase authorisation",
      "family": "trade",
      "owner": "Procurement manager",
      "info": [
        "Purchase request",
        "PR-190"
      ],
      "measure": [
        "Order amount INR",
        "72000"
      ]
    },
    {
      "id": "freight-allocation",
      "name": "Freight allocation",
      "family": "trade",
      "owner": "Logistics analyst",
      "info": [
        "Consignment",
        "CN-27"
      ],
      "measure": [
        "Unallocated cost INR",
        "550"
      ]
    },
    {
      "id": "cycle-count",
      "name": "Cycle count",
      "family": "trade",
      "owner": "Inventory controller",
      "info": [
        "Bin code",
        "B-047"
      ],
      "measure": [
        "Absolute count difference",
        "6"
      ]
    },
    {
      "id": "partial-fulfilment",
      "name": "Partial fulfilment",
      "family": "trade",
      "owner": "Order desk",
      "info": [
        "Shipment group",
        "First dispatch"
      ],
      "measure": [
        "Unfilled units",
        "11"
      ]
    },
    {
      "id": "backorder-release",
      "name": "Backorder release",
      "family": "trade",
      "owner": "Dispatch planner",
      "info": [
        "Allocation ID",
        "AL-86"
      ],
      "measure": [
        "Waiting days",
        "10"
      ]
    },
    {
      "id": "return-authorisation",
      "name": "Return authorisation",
      "family": "trade",
      "owner": "Returns lead",
      "info": [
        "Return reason",
        "Wrong variant"
      ],
      "measure": [
        "Days since delivery",
        "19"
      ]
    },
    {
      "id": "picking-quality",
      "name": "Picking quality",
      "family": "trade",
      "owner": "Warehouse lead",
      "info": [
        "Pick wave",
        "Wave 03"
      ],
      "measure": [
        "Lines in error",
        "3"
      ]
    },
    {
      "id": "supplier-delivery-review",
      "name": "Supplier delivery review",
      "family": "trade",
      "owner": "Buyer",
      "info": [
        "Supplier order",
        "PO-134"
      ],
      "measure": [
        "Days late",
        "5"
      ]
    },
    {
      "id": "slow-stock-review",
      "name": "Slow stock review",
      "family": "trade",
      "owner": "Category buyer",
      "info": [
        "Storage zone",
        "Reserve"
      ],
      "measure": [
        "Days since issue",
        "98"
      ]
    },
    {
      "id": "wholesale-pricing",
      "name": "Wholesale pricing",
      "family": "trade",
      "owner": "Pricing lead",
      "info": [
        "Price list",
        "Dealer tier B"
      ],
      "measure": [
        "Markup percent",
        "9"
      ]
    },
    {
      "id": "stock-reservation",
      "name": "Stock reservation",
      "family": "trade",
      "owner": "Order coordinator",
      "info": [
        "Reservation",
        "RES-34"
      ],
      "measure": [
        "Hold hours",
        "30"
      ]
    },
    {
      "id": "carrier-invoice-check",
      "name": "Carrier invoice check",
      "family": "trade",
      "owner": "Freight coordinator",
      "info": [
        "Carrier bill",
        "CB-104"
      ],
      "measure": [
        "Excess charge INR",
        "900"
      ]
    },
    {
      "id": "budget-approval",
      "name": "Budget approval",
      "family": "project",
      "owner": "Project sponsor",
      "info": [
        "Budget version",
        "Baseline 03"
      ],
      "measure": [
        "Extra funding INR",
        "85000"
      ]
    },
    {
      "id": "milestone-acceptance",
      "name": "Milestone acceptance",
      "family": "project",
      "owner": "Project manager",
      "info": [
        "Milestone",
        "Handover 02"
      ],
      "measure": [
        "Open criteria",
        "2"
      ]
    },
    {
      "id": "timesheet-approval",
      "name": "Timesheet approval",
      "family": "project",
      "owner": "Resource manager",
      "info": [
        "Time category",
        "Delivery"
      ],
      "measure": [
        "Weekly hours",
        "46"
      ]
    },
    {
      "id": "scope-change",
      "name": "Scope change",
      "family": "project",
      "owner": "Project lead",
      "info": [
        "Change request",
        "CR-73"
      ],
      "measure": [
        "Additional days",
        "6"
      ]
    },
    {
      "id": "schedule-exception",
      "name": "Schedule exception",
      "family": "project",
      "owner": "Delivery manager",
      "info": [
        "Dependency",
        "Client review"
      ],
      "measure": [
        "Delay days",
        "5"
      ]
    },
    {
      "id": "resource-booking",
      "name": "Resource booking",
      "family": "project",
      "owner": "Delivery planner",
      "info": [
        "Resource type",
        "Specialist"
      ],
      "measure": [
        "Hours short",
        "8"
      ]
    },
    {
      "id": "task-acceptance",
      "name": "Task acceptance",
      "family": "project",
      "owner": "Workstream lead",
      "info": [
        "Work package",
        "Release set 3"
      ],
      "measure": [
        "Failed checks",
        "2"
      ]
    },
    {
      "id": "staff-allocation",
      "name": "Staff allocation",
      "family": "project",
      "owner": "Team lead",
      "info": [
        "Team assignment",
        "Delivery group A"
      ],
      "measure": [
        "Allocation percent",
        "115"
      ]
    },
    {
      "id": "cost-forecast-review",
      "name": "Cost forecast review",
      "family": "project",
      "owner": "Project controller",
      "info": [
        "Forecast cycle",
        "Month 3"
      ],
      "measure": [
        "Predicted overrun percent",
        "9"
      ]
    },
    {
      "id": "defect-handover",
      "name": "Defect handover",
      "family": "project",
      "owner": "Quality lead",
      "info": [
        "Handover area",
        "Section B"
      ],
      "measure": [
        "Unverified fixes",
        "4"
      ]
    },
    {
      "id": "estimate-review",
      "name": "Estimate review",
      "family": "project",
      "owner": "Estimating lead",
      "info": [
        "Estimate version",
        "Round 2"
      ],
      "measure": [
        "Absolute variance percent",
        "17"
      ]
    },
    {
      "id": "client-approval",
      "name": "Client approval",
      "family": "project",
      "owner": "Account manager",
      "info": [
        "Review stage",
        "Final approval"
      ],
      "measure": [
        "Waiting days",
        "6"
      ]
    },
    {
      "id": "spend-review",
      "name": "Spend review",
      "family": "project",
      "owner": "Finance lead",
      "info": [
        "Review period",
        "Week 08"
      ],
      "measure": [
        "Budget used percent",
        "86"
      ]
    },
    {
      "id": "deliverable-handoff",
      "name": "Deliverable handoff",
      "family": "project",
      "owner": "Delivery coordinator",
      "info": [
        "Delivery register",
        "Issue 05"
      ],
      "measure": [
        "Missing files",
        "3"
      ]
    },
    {
      "id": "revision-request",
      "name": "Revision request",
      "family": "project",
      "owner": "Client lead",
      "info": [
        "Revision scope",
        "Final details"
      ],
      "measure": [
        "Rounds requested",
        "4"
      ]
    },
    {
      "id": "subscription-activation",
      "name": "Subscription activation",
      "family": "service",
      "owner": "Account coordinator",
      "info": [
        "Plan code",
        "Standard"
      ],
      "measure": [
        "Outstanding steps",
        "2"
      ]
    },
    {
      "id": "renewal-review",
      "name": "Renewal review",
      "family": "service",
      "owner": "Account manager",
      "info": [
        "Agreement",
        "AGR-08"
      ],
      "measure": [
        "Days to renewal",
        "14"
      ]
    },
    {
      "id": "cancellation-review",
      "name": "Cancellation review",
      "family": "service",
      "owner": "Retention lead",
      "info": [
        "Reason category",
        "Low usage"
      ],
      "measure": [
        "Unresolved issues",
        "2"
      ]
    },
    {
      "id": "plan-change",
      "name": "Plan change",
      "family": "service",
      "owner": "Revenue analyst",
      "info": [
        "Change type",
        "Downgrade"
      ],
      "measure": [
        "Fee reduction percent",
        "22"
      ]
    },
    {
      "id": "service-capacity",
      "name": "Service capacity",
      "family": "service",
      "owner": "Operations lead",
      "info": [
        "Roster group",
        "Team 2"
      ],
      "measure": [
        "Booked hours",
        "39"
      ]
    },
    {
      "id": "response-escalation",
      "name": "Response escalation",
      "family": "service",
      "owner": "Support lead",
      "info": [
        "Contact channel",
        "Portal"
      ],
      "measure": [
        "Waiting minutes",
        "65"
      ]
    },
    {
      "id": "request-triage",
      "name": "Request triage",
      "family": "service",
      "owner": "Service dispatcher",
      "info": [
        "Queue",
        "Account care"
      ],
      "measure": [
        "Open requests",
        "23"
      ]
    },
    {
      "id": "contract-setup",
      "name": "Contract setup",
      "family": "service",
      "owner": "Contract manager",
      "info": [
        "Agreement version",
        "Issue 3"
      ],
      "measure": [
        "Missing approvals",
        "1"
      ]
    },
    {
      "id": "service-exception",
      "name": "Service exception",
      "family": "service",
      "owner": "Service owner",
      "info": [
        "Incident class",
        "Delayed delivery"
      ],
      "measure": [
        "Minutes over target",
        "35"
      ]
    },
    {
      "id": "attendance-review",
      "name": "Attendance review",
      "family": "service",
      "owner": "Scheduling lead",
      "info": [
        "Booking group",
        "Weekday"
      ],
      "measure": [
        "Missed sessions",
        "3"
      ]
    },
    {
      "id": "account-setup",
      "name": "Account setup",
      "family": "service",
      "owner": "Implementation owner",
      "info": [
        "Setup phase",
        "First review"
      ],
      "measure": [
        "Days since kickoff",
        "12"
      ]
    },
    {
      "id": "usage-approval",
      "name": "Usage approval",
      "family": "service",
      "owner": "Service manager",
      "info": [
        "Allowance cycle",
        "Month 04"
      ],
      "measure": [
        "Hours over allowance",
        "5"
      ]
    },
    {
      "id": "account-review",
      "name": "Account review",
      "family": "service",
      "owner": "Customer success lead",
      "info": [
        "Review type",
        "Quarterly"
      ],
      "measure": [
        "Days since review",
        "99"
      ]
    },
    {
      "id": "shift-coverage",
      "name": "Shift coverage",
      "family": "service",
      "owner": "Roster planner",
      "info": [
        "Service window",
        "Afternoon"
      ],
      "measure": [
        "Uncovered visits",
        "3"
      ]
    },
    {
      "id": "service-credit-review",
      "name": "Service credit review",
      "family": "service",
      "owner": "Billing lead",
      "info": [
        "Credit reason",
        "Missed delivery"
      ],
      "measure": [
        "Credit amount INR",
        "2800"
      ]
    }
  ]
}
if (typeof module !== "undefined") module.exports = catalog
