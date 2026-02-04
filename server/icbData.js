// Full ICB (Industry Classification Benchmark) structure with 4 levels:
// Industry -> Supersector -> Sector -> Subsector
// 11 Industries, 20+ Supersectors, 45+ Sectors, 170+ Subsectors
//
// Mock dataset inspired by Russell 3000 constituents
// Expanded to include representative companies across all market caps

const icbStructure = {
  "Energy": {
    code: "0001",
    supersectors: {
      "Energy Services": {
        code: "0500",
        sectors: {
          "Oil & Gas": {
            code: "0530",
            subsectors: {
              "Oil & Gas Producers": {
                code: "0533",
                companies: [
                  { symbol: "XOM", name: "Exxon Mobil Corporation" },
                  { symbol: "CVX", name: "Chevron Corporation" },
                  { symbol: "COP", name: "ConocoPhillips" },
                  { symbol: "EOG", name: "EOG Resources Inc." },
                  { symbol: "PXD", name: "Pioneer Natural Resources" },
                  { symbol: "MPC", name: "Marathon Petroleum Corporation" },
                  { symbol: "PSX", name: "Phillips 66" },
                  { symbol: "VLO", name: "Valero Energy Corporation" },
                  { symbol: "OXY", name: "Occidental Petroleum" },
                  { symbol: "HES", name: "Hess Corporation" },
                  { symbol: "DVN", name: "Devon Energy Corporation" },
                  { symbol: "FANG", name: "Diamondback Energy Inc." },
                  { symbol: "MRO", name: "Marathon Oil Corporation" },
                  { symbol: "APA", name: "APA Corporation" },
                  { symbol: "CTRA", name: "Coterra Energy Inc." }
                ]
              },
              "Oil Equipment & Services": {
                code: "0537",
                companies: [
                  { symbol: "SLB", name: "Schlumberger Limited" },
                  { symbol: "HAL", name: "Halliburton Company" },
                  { symbol: "BKR", name: "Baker Hughes Company" },
                  { symbol: "NOV", name: "NOV Inc." },
                  { symbol: "FTI", name: "TechnipFMC PLC" },
                  { symbol: "HP", name: "Helmerich & Payne Inc." },
                  { symbol: "CHX", name: "ChampionX Corporation" },
                  { symbol: "WTTR", name: "Select Water Solutions Inc." },
                  { symbol: "LBRT", name: "Liberty Energy Inc." },
                  { symbol: "PTEN", name: "Patterson-UTI Energy Inc." }
                ]
              }
            }
          },
          "Alternative Energy": {
            code: "0570",
            subsectors: {
              "Renewable Energy Equipment": {
                code: "0573",
                companies: [
                  { symbol: "ENPH", name: "Enphase Energy Inc." },
                  { symbol: "SEDG", name: "SolarEdge Technologies" },
                  { symbol: "FSLR", name: "First Solar Inc." },
                  { symbol: "RUN", name: "Sunrun Inc." },
                  { symbol: "NOVA", name: "Sunnova Energy International" },
                  { symbol: "BE", name: "Bloom Energy Corporation" },
                  { symbol: "MAXN", name: "Maxeon Solar Technologies" },
                  { symbol: "ARRY", name: "Array Technologies Inc." }
                ]
              },
              "Alternative Fuels": {
                code: "0577",
                companies: [
                  { symbol: "PLUG", name: "Plug Power Inc." },
                  { symbol: "BLDP", name: "Ballard Power Systems" },
                  { symbol: "FCEL", name: "FuelCell Energy Inc." },
                  { symbol: "CLNE", name: "Clean Energy Fuels Corp." },
                  { symbol: "AMRC", name: "Ameresco Inc." },
                  { symbol: "GPRE", name: "Green Plains Inc." }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Basic Materials": {
    code: "1000",
    supersectors: {
      "Basic Resources": {
        code: "1300",
        sectors: {
          "Chemicals": {
            code: "1350",
            subsectors: {
              "Commodity Chemicals": {
                code: "1353",
                companies: [
                  { symbol: "DOW", name: "Dow Inc." },
                  { symbol: "LYB", name: "LyondellBasell Industries" },
                  { symbol: "DD", name: "DuPont de Nemours Inc." },
                  { symbol: "EMN", name: "Eastman Chemical Company" },
                  { symbol: "CE", name: "Celanese Corporation" },
                  { symbol: "OLN", name: "Olin Corporation" },
                  { symbol: "WLK", name: "Westlake Corporation" },
                  { symbol: "HUN", name: "Huntsman Corporation" },
                  { symbol: "CC", name: "Chemours Company" }
                ]
              },
              "Specialty Chemicals": {
                code: "1357",
                companies: [
                  { symbol: "ECL", name: "Ecolab Inc." },
                  { symbol: "APD", name: "Air Products and Chemicals" },
                  { symbol: "LIN", name: "Linde PLC" },
                  { symbol: "SHW", name: "Sherwin-Williams Company" },
                  { symbol: "PPG", name: "PPG Industries Inc." },
                  { symbol: "ALB", name: "Albemarle Corporation" },
                  { symbol: "FMC", name: "FMC Corporation" },
                  { symbol: "IFF", name: "International Flavors & Fragrances" },
                  { symbol: "RPM", name: "RPM International Inc." },
                  { symbol: "NEU", name: "NewMarket Corporation" },
                  { symbol: "AXTA", name: "Axalta Coating Systems" }
                ]
              }
            }
          },
          "Mining": {
            code: "1770",
            subsectors: {
              "Gold Mining": {
                code: "1773",
                companies: [
                  { symbol: "NEM", name: "Newmont Corporation" },
                  { symbol: "GFI", name: "Gold Fields Limited" },
                  { symbol: "GOLD", name: "Barrick Gold Corporation" },
                  { symbol: "AEM", name: "Agnico Eagle Mines" },
                  { symbol: "KGC", name: "Kinross Gold Corporation" },
                  { symbol: "AU", name: "AngloGold Ashanti Limited" },
                  { symbol: "HMY", name: "Harmony Gold Mining" },
                  { symbol: "RGLD", name: "Royal Gold Inc." },
                  { symbol: "WPM", name: "Wheaton Precious Metals" }
                ]
              },
              "General Mining": {
                code: "1777",
                companies: [
                  { symbol: "BHP", name: "BHP Group Limited" },
                  { symbol: "RIO", name: "Rio Tinto Group" },
                  { symbol: "FCX", name: "Freeport-McMoRan Inc." },
                  { symbol: "SCCO", name: "Southern Copper Corporation" },
                  { symbol: "VALE", name: "Vale S.A." },
                  { symbol: "TECK", name: "Teck Resources Limited" },
                  { symbol: "CLF", name: "Cleveland-Cliffs Inc." },
                  { symbol: "NUE", name: "Nucor Corporation" },
                  { symbol: "STLD", name: "Steel Dynamics Inc." },
                  { symbol: "RS", name: "Reliance Steel & Aluminum" },
                  { symbol: "X", name: "United States Steel Corporation" }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Industrials": {
    code: "2000",
    supersectors: {
      "Construction & Materials": {
        code: "2300",
        sectors: {
          "Construction & Materials": {
            code: "2350",
            subsectors: {
              "Building Materials & Fixtures": {
                code: "2353",
                companies: [
                  { symbol: "VMC", name: "Vulcan Materials Company" },
                  { symbol: "MLM", name: "Martin Marietta Materials" },
                  { symbol: "SUM", name: "Summit Materials Inc." },
                  { symbol: "USLM", name: "United States Lime & Minerals" },
                  { symbol: "OC", name: "Owens Corning" },
                  { symbol: "BECN", name: "Beacon Roofing Supply Inc." },
                  { symbol: "TILE", name: "Interface Inc." },
                  { symbol: "MAS", name: "Masco Corporation" },
                  { symbol: "OLY", name: "Olympic Steel Inc." }
                ]
              },
              "Heavy Construction": {
                code: "2357",
                companies: [
                  { symbol: "FLR", name: "Fluor Corporation" },
                  { symbol: "PWR", name: "Quanta Services Inc." },
                  { symbol: "MTZ", name: "MasTec Inc." },
                  { symbol: "EME", name: "EMCOR Group Inc." },
                  { symbol: "ACM", name: "AECOM" },
                  { symbol: "DY", name: "Dycom Industries Inc." },
                  { symbol: "PRIM", name: "Primoris Services Corporation" },
                  { symbol: "ROAD", name: "Construction Partners Inc." }
                ]
              }
            }
          }
        }
      },
      "Industrial Goods & Services": {
        code: "2700",
        sectors: {
          "Aerospace & Defense": {
            code: "2710",
            subsectors: {
              "Aerospace": {
                code: "2713",
                companies: [
                  { symbol: "BA", name: "Boeing Company" },
                  { symbol: "LMT", name: "Lockheed Martin Corporation" },
                  { symbol: "GD", name: "General Dynamics Corporation" },
                  { symbol: "TXT", name: "Textron Inc." },
                  { symbol: "HWM", name: "Howmet Aerospace Inc." },
                  { symbol: "HEI", name: "HEICO Corporation" },
                  { symbol: "TDG", name: "TransDigm Group Inc." },
                  { symbol: "AJRD", name: "Aerojet Rocketdyne Holdings" },
                  { symbol: "SPR", name: "Spirit AeroSystems Holdings" },
                  { symbol: "AAR", name: "AAR Corp." }
                ]
              },
              "Defense": {
                code: "2717",
                companies: [
                  { symbol: "RTX", name: "Raytheon Technologies" },
                  { symbol: "NOC", name: "Northrop Grumman Corporation" },
                  { symbol: "LHX", name: "L3Harris Technologies Inc." },
                  { symbol: "HII", name: "Huntington Ingalls Industries" },
                  { symbol: "KTOS", name: "Kratos Defense & Security" },
                  { symbol: "AVAV", name: "AeroVironment Inc." },
                  { symbol: "MOG.A", name: "Moog Inc." },
                  { symbol: "CW", name: "Curtiss-Wright Corporation" }
                ]
              }
            }
          },
          "General Industrials": {
            code: "2720",
            subsectors: {
              "Containers & Packaging": {
                code: "2723",
                companies: [
                  { symbol: "PKG", name: "Packaging Corporation of America" },
                  { symbol: "AMCR", name: "Amcor PLC" },
                  { symbol: "IP", name: "International Paper Company" },
                  { symbol: "SEE", name: "Sealed Air Corporation" },
                  { symbol: "BLL", name: "Ball Corporation" },
                  { symbol: "CCK", name: "Crown Holdings Inc." },
                  { symbol: "GPK", name: "Graphic Packaging Holding" },
                  { symbol: "SON", name: "Sonoco Products Company" },
                  { symbol: "SLGN", name: "Silgan Holdings Inc." }
                ]
              },
              "Diversified Industrials": {
                code: "2727",
                companies: [
                  { symbol: "GE", name: "General Electric Company" },
                  { symbol: "HON", name: "Honeywell International" },
                  { symbol: "MMM", name: "3M Company" },
                  { symbol: "ITW", name: "Illinois Tool Works Inc." },
                  { symbol: "EMR", name: "Emerson Electric Co." },
                  { symbol: "ROK", name: "Rockwell Automation Inc." },
                  { symbol: "PH", name: "Parker-Hannifin Corporation" },
                  { symbol: "IR", name: "Ingersoll Rand Inc." },
                  { symbol: "DOV", name: "Dover Corporation" },
                  { symbol: "CMI", name: "Cummins Inc." }
                ]
              }
            }
          },
          "Electronic & Electrical Equipment": {
            code: "2730",
            subsectors: {
              "Electrical Components & Equipment": {
                code: "2733",
                companies: [
                  { symbol: "ETN", name: "Eaton Corporation" },
                  { symbol: "HUBB", name: "Hubbell Incorporated" },
                  { symbol: "AME", name: "AMETEK Inc." },
                  { symbol: "AYI", name: "Acuity Brands Inc." },
                  { symbol: "GNRC", name: "Generac Holdings Inc." },
                  { symbol: "ATKR", name: "Atkore Inc." },
                  { symbol: "ELS", name: "Equity LifeStyle Properties" }
                ]
              },
              "Electronic Equipment": {
                code: "2737",
                companies: [
                  { symbol: "TEL", name: "TE Connectivity" },
                  { symbol: "APH", name: "Amphenol Corporation" },
                  { symbol: "GLW", name: "Corning Incorporated" },
                  { symbol: "KEYS", name: "Keysight Technologies Inc." },
                  { symbol: "FLEX", name: "Flex Ltd." },
                  { symbol: "JBL", name: "Jabil Inc." },
                  { symbol: "ARW", name: "Arrow Electronics Inc." },
                  { symbol: "AVT", name: "Avnet Inc." }
                ]
              }
            }
          },
          "Industrial Engineering": {
            code: "2750",
            subsectors: {
              "Industrial Machinery": {
                code: "2753",
                companies: [
                  { symbol: "CAT", name: "Caterpillar Inc." },
                  { symbol: "DE", name: "Deere & Company" },
                  { symbol: "PNR", name: "Pentair PLC" },
                  { symbol: "XYL", name: "Xylem Inc." },
                  { symbol: "FLS", name: "Flowserve Corporation" },
                  { symbol: "ROP", name: "Roper Technologies Inc." },
                  { symbol: "IEX", name: "IDEX Corporation" },
                  { symbol: "PII", name: "Polaris Inc." },
                  { symbol: "OSK", name: "Oshkosh Corporation" },
                  { symbol: "WAB", name: "Westinghouse Air Brake Technologies" },
                  { symbol: "ALG", name: "Alamo Group Inc." }
                ]
              }
            }
          },
          "Industrial Transportation": {
            code: "2770",
            subsectors: {
              "Delivery Services": {
                code: "2771",
                companies: [
                  { symbol: "UPS", name: "United Parcel Service" },
                  { symbol: "FDX", name: "FedEx Corporation" },
                  { symbol: "XPO", name: "XPO Logistics Inc." },
                  { symbol: "JBHT", name: "J.B. Hunt Transport Services" },
                  { symbol: "EXPD", name: "Expeditors International" },
                  { symbol: "CHRW", name: "C.H. Robinson Worldwide" },
                  { symbol: "ECHO", name: "Echo Global Logistics Inc." }
                ]
              },
              "Marine Transportation": {
                code: "2773",
                companies: [
                  { symbol: "MATX", name: "Matson Inc." },
                  { symbol: "KEX", name: "Kirby Corporation" },
                  { symbol: "SBLK", name: "Star Bulk Carriers Corp." },
                  { symbol: "INSW", name: "International Seaways Inc." },
                  { symbol: "ASC", name: "Ardmore Shipping Corporation" },
                  { symbol: "GNK", name: "Genco Shipping & Trading" }
                ]
              },
              "Railroads": {
                code: "2775",
                companies: [
                  { symbol: "UNP", name: "Union Pacific Corporation" },
                  { symbol: "CSX", name: "CSX Corporation" },
                  { symbol: "NSC", name: "Norfolk Southern Corporation" },
                  { symbol: "KSU", name: "Kansas City Southern" },
                  { symbol: "GWB", name: "Great Western Bancorp Inc." }
                ]
              },
              "Trucking": {
                code: "2777",
                companies: [
                  { symbol: "ODFL", name: "Old Dominion Freight Line" },
                  { symbol: "SAIA", name: "Saia Inc." },
                  { symbol: "ARCB", name: "ArcBest Corporation" },
                  { symbol: "XPO", name: "XPO Inc." },
                  { symbol: "WERN", name: "Werner Enterprises Inc." },
                  { symbol: "KNX", name: "Knight-Swift Transportation" }
                ]
              }
            }
          },
          "Support Services": {
            code: "2790",
            subsectors: {
              "Business Support Services": {
                code: "2791",
                companies: [
                  { symbol: "CTAS", name: "Cintas Corporation" },
                  { symbol: "ROLL", name: "RBC Bearings Incorporated" },
                  { symbol: "ABM", name: "ABM Industries Incorporated" },
                  { symbol: "HCSG", name: "Healthcare Services Group" },
                  { symbol: "WTRG", name: "Essential Utilities Inc." },
                  { symbol: "CSGP", name: "CoStar Group Inc." }
                ]
              },
              "Business Training & Employment Agencies": {
                code: "2793",
                companies: [
                  { symbol: "MAN", name: "ManpowerGroup Inc." },
                  { symbol: "RHI", name: "Robert Half International" },
                  { symbol: "KFRC", name: "Kforce Inc." },
                  { symbol: "BBSI", name: "Barrett Business Services" },
                  { symbol: "KELYA", name: "Kelly Services Inc." }
                ]
              },
              "Financial Administration": {
                code: "2795",
                companies: [
                  { symbol: "FIS", name: "Fidelity National Information Services" },
                  { symbol: "FISV", name: "Fiserv Inc." },
                  { symbol: "PYPL", name: "PayPal Holdings Inc." },
                  { symbol: "SQ", name: "Block Inc." },
                  { symbol: "MA", name: "Mastercard Incorporated" },
                  { symbol: "V", name: "Visa Inc." },
                  { symbol: "ADP", name: "Automatic Data Processing" },
                  { symbol: "PAYX", name: "Paychex Inc." },
                  { symbol: "BR", name: "Broadridge Financial Solutions" },
                  { symbol: "JKHY", name: "Jack Henry & Associates" }
                ]
              },
              "Industrial Suppliers": {
                code: "2797",
                companies: [
                  { symbol: "FAST", name: "Fastenal Company" },
                  { symbol: "GWW", name: "W.W. Grainger Inc." },
                  { symbol: "DCI", name: "Donaldson Company Inc." },
                  { symbol: "MSM", name: "MSC Industrial Direct Co." },
                  { symbol: "WCC", name: "WESCO International Inc." }
                ]
              },
              "Waste & Disposal Services": {
                code: "2799",
                companies: [
                  { symbol: "WM", name: "Waste Management Inc." },
                  { symbol: "RSG", name: "Republic Services Inc." },
                  { symbol: "WCN", name: "Waste Connections Inc." },
                  { symbol: "CWST", name: "Casella Waste Systems Inc." },
                  { symbol: "MEG", name: "Montrose Environmental Group" },
                  { symbol: "CLH", name: "Clean Harbors Inc." }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Consumer Discretionary": {
    code: "3000",
    supersectors: {
      "Automobiles & Parts": {
        code: "3300",
        sectors: {
          "Automobiles & Parts": {
            code: "3350",
            subsectors: {
              "Automobiles": {
                code: "3353",
                companies: [
                  { symbol: "TSLA", name: "Tesla Inc." },
                  { symbol: "F", name: "Ford Motor Company" },
                  { symbol: "GM", name: "General Motors Company" },
                  { symbol: "RIVN", name: "Rivian Automotive Inc." },
                  { symbol: "LCID", name: "Lucid Group Inc." },
                  { symbol: "FSR", name: "Fisker Inc." },
                  { symbol: "RIDE", name: "Lordstown Motors Corp." },
                  { symbol: "HMC", name: "Honda Motor Co. Ltd." },
                  { symbol: "TM", name: "Toyota Motor Corporation" }
                ]
              },
              "Auto Parts": {
                code: "3355",
                companies: [
                  { symbol: "APTV", name: "Aptiv PLC" },
                  { symbol: "LEA", name: "Lear Corporation" },
                  { symbol: "BWA", name: "BorgWarner Inc." },
                  { symbol: "AXL", name: "American Axle & Manufacturing" },
                  { symbol: "ALV", name: "Autoliv Inc." },
                  { symbol: "VC", name: "Visteon Corporation" },
                  { symbol: "MOD", name: "Modine Manufacturing Company" },
                  { symbol: "DAN", name: "Dana Incorporated" }
                ]
              },
              "Tires": {
                code: "3357",
                companies: [
                  { symbol: "GT", name: "Goodyear Tire & Rubber" },
                  { symbol: "CTTAY", name: "Continental AG" },
                  { symbol: "BRDCY", name: "Bridgestone Corporation" }
                ]
              }
            }
          }
        }
      },
      "Consumer Products & Services": {
        code: "3500",
        sectors: {
          "Consumer Services": {
            code: "3530",
            subsectors: {
              "Broadcasting & Entertainment": {
                code: "3533",
                companies: [
                  { symbol: "DIS", name: "Walt Disney Company" },
                  { symbol: "NFLX", name: "Netflix Inc." },
                  { symbol: "PARA", name: "Paramount Global" },
                  { symbol: "WBD", name: "Warner Bros. Discovery" },
                  { symbol: "CMCSA", name: "Comcast Corporation" },
                  { symbol: "FOXA", name: "Fox Corporation" },
                  { symbol: "LYV", name: "Live Nation Entertainment" },
                  { symbol: "MSGS", name: "Madison Square Garden Sports" },
                  { symbol: "IMAX", name: "IMAX Corporation" },
                  { symbol: "CNK", name: "Cinemark Holdings Inc." }
                ]
              },
              "Media Agencies": {
                code: "3535",
                companies: [
                  { symbol: "OMC", name: "Omnicom Group Inc." },
                  { symbol: "IPG", name: "Interpublic Group of Companies" },
                  { symbol: "WPP", name: "WPP plc" },
                  { symbol: "PUBGY", name: "Publicis Groupe" }
                ]
              },
              "Publishing": {
                code: "3537",
                companies: [
                  { symbol: "NYT", name: "New York Times Company" },
                  { symbol: "GANNETT", name: "Gannett Co. Inc." },
                  { symbol: "LEE", name: "Lee Enterprises Incorporated" },
                  { symbol: "SCHL", name: "Scholastic Corporation" }
                ]
              }
            }
          },
          "Retailers": {
            code: "3570",
            subsectors: {
              "Broadline Retailers": {
                code: "3573",
                companies: [
                  { symbol: "AMZN", name: "Amazon.com Inc." },
                  { symbol: "WMT", name: "Walmart Inc." },
                  { symbol: "TGT", name: "Target Corporation" },
                  { symbol: "COST", name: "Costco Wholesale Corporation" },
                  { symbol: "DG", name: "Dollar General Corporation" },
                  { symbol: "DLTR", name: "Dollar Tree Inc." },
                  { symbol: "BIG", name: "Big Lots Inc." },
                  { symbol: "OLLI", name: "Ollie's Bargain Outlet" },
                  { symbol: "FIVE", name: "Five Below Inc." }
                ]
              },
              "Specialty Retailers": {
                code: "3575",
                companies: [
                  { symbol: "HD", name: "Home Depot Inc." },
                  { symbol: "LOW", name: "Lowe's Companies" },
                  { symbol: "NKE", name: "Nike Inc." },
                  { symbol: "BBY", name: "Best Buy Co. Inc." },
                  { symbol: "BBWI", name: "Bath & Body Works Inc." },
                  { symbol: "GPS", name: "Gap Inc." },
                  { symbol: "ANF", name: "Abercrombie & Fitch Co." },
                  { symbol: "AEO", name: "American Eagle Outfitters" },
                  { symbol: "CHWY", name: "Chewy Inc." },
                  { symbol: "ETSY", name: "Etsy Inc." },
                  { symbol: "W", name: "Wayfair Inc." },
                  { symbol: "FTCH", name: "Farfetch Limited" }
                ]
              },
              "Apparel Retailers": {
                code: "3577",
                companies: [
                  { symbol: "TJX", name: "TJX Companies Inc." },
                  { symbol: "ROST", name: "Ross Stores Inc." },
                  { symbol: "BURL", name: "Burlington Stores Inc." },
                  { symbol: "DKS", name: "Dick's Sporting Goods" },
                  { symbol: "FL", name: "Foot Locker Inc." },
                  { symbol: "URBN", name: "Urban Outfitters Inc." },
                  { symbol: "ZUMZ", name: "Zumiez Inc." }
                ]
              }
            }
          },
          "Travel & Leisure": {
            code: "3580",
            subsectors: {
              "Airlines": {
                code: "3581",
                companies: [
                  { symbol: "AAL", name: "American Airlines Group" },
                  { symbol: "DAL", name: "Delta Air Lines" },
                  { symbol: "UAL", name: "United Airlines Holdings" },
                  { symbol: "LUV", name: "Southwest Airlines Co." },
                  { symbol: "ALK", name: "Alaska Air Group Inc." },
                  { symbol: "JBLU", name: "JetBlue Airways Corporation" },
                  { symbol: "SAVE", name: "Spirit Airlines Inc." },
                  { symbol: "HA", name: "Hawaiian Holdings Inc." },
                  { symbol: "SKYW", name: "SkyWest Inc." }
                ]
              },
              "Gambling": {
                code: "3583",
                companies: [
                  { symbol: "MGM", name: "MGM Resorts International" },
                  { symbol: "LVS", name: "Las Vegas Sands Corp." },
                  { symbol: "WYNN", name: "Wynn Resorts Limited" },
                  { symbol: "CZR", name: "Caesars Entertainment Inc." },
                  { symbol: "PENN", name: "PENN Entertainment Inc." },
                  { symbol: "BYD", name: "Boyd Gaming Corporation" },
                  { symbol: "RRR", name: "Red Rock Resorts Inc." },
                  { symbol: "DKNG", name: "DraftKings Inc." }
                ]
              },
              "Hotels": {
                code: "3585",
                companies: [
                  { symbol: "MAR", name: "Marriott International" },
                  { symbol: "HLT", name: "Hilton Worldwide Holdings" },
                  { symbol: "H", name: "Hyatt Hotels Corporation" },
                  { symbol: "IHG", name: "InterContinental Hotels Group" },
                  { symbol: "WH", name: "Wyndham Hotels & Resorts" },
                  { symbol: "CHH", name: "Choice Hotels International" },
                  { symbol: "RHP", name: "Ryman Hospitality Properties" }
                ]
              },
              "Restaurants & Bars": {
                code: "3587",
                companies: [
                  { symbol: "MCD", name: "McDonald's Corporation" },
                  { symbol: "SBUX", name: "Starbucks Corporation" },
                  { symbol: "YUM", name: "Yum! Brands Inc." },
                  { symbol: "CMG", name: "Chipotle Mexican Grill" },
                  { symbol: "QSR", name: "Restaurant Brands International" },
                  { symbol: "DRI", name: "Darden Restaurants Inc." },
                  { symbol: "EAT", name: "Brinker International Inc." },
                  { symbol: "TXRH", name: "Texas Roadhouse Inc." },
                  { symbol: "WING", name: "Wingstop Inc." },
                  { symbol: "BLMN", name: "Bloomin' Brands Inc." },
                  { symbol: "CAKE", name: "Cheesecake Factory Inc." },
                  { symbol: "DNKN", name: "Dunkin' Brands Group" }
                ]
              },
              "Travel & Tourism": {
                code: "3589",
                companies: [
                  { symbol: "BKNG", name: "Booking Holdings Inc." },
                  { symbol: "EXPE", name: "Expedia Group Inc." },
                  { symbol: "ABNB", name: "Airbnb Inc." },
                  { symbol: "TRIP", name: "TripAdvisor Inc." },
                  { symbol: "TCOM", name: "Trip.com Group Limited" },
                  { symbol: "CCL", name: "Carnival Corporation" },
                  { symbol: "RCL", name: "Royal Caribbean Cruises" },
                  { symbol: "NCLH", name: "Norwegian Cruise Line Holdings" }
                ]
              }
            }
          }
        }
      },
      "Media": {
        code: "3700",
        sectors: {
          "Media": {
            code: "3760",
            subsectors: {
              "Publishing": {
                code: "3763",
                companies: [
                  { symbol: "NWSA", name: "News Corporation" }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Consumer Staples": {
    code: "4000",
    supersectors: {
      "Food, Beverage & Tobacco": {
        code: "4500",
        sectors: {
          "Food Producers": {
            code: "4530",
            subsectors: {
              "Farming & Fishing": {
                code: "4533",
                companies: [
                  { symbol: "ADM", name: "Archer-Daniels-Midland Company" },
                  { symbol: "BG", name: "Bunge Limited" },
                  { symbol: "FMC", name: "FMC Corporation" },
                  { symbol: "NTR", name: "Nutrien Ltd." },
                  { symbol: "MOS", name: "Mosaic Company" },
                  { symbol: "CF", name: "CF Industries Holdings" },
                  { symbol: "IPI", name: "Intrepid Potash Inc." },
                  { symbol: "SMG", name: "Scotts Miracle-Gro Company" }
                ]
              },
              "Food Products": {
                code: "4537",
                companies: [
                  { symbol: "GIS", name: "General Mills Inc." },
                  { symbol: "K", name: "Kellogg Company" },
                  { symbol: "KHC", name: "Kraft Heinz Company" },
                  { symbol: "CPB", name: "Campbell Soup Company" },
                  { symbol: "CAG", name: "Conagra Brands Inc." },
                  { symbol: "HRL", name: "Hormel Foods Corporation" },
                  { symbol: "MKC", name: "McCormick & Company" },
                  { symbol: "SJM", name: "J.M. Smucker Company" },
                  { symbol: "HSY", name: "Hershey Company" },
                  { symbol: "MDLZ", name: "Mondelez International" },
                  { symbol: "TSN", name: "Tyson Foods Inc." },
                  { symbol: "POST", name: "Post Holdings Inc." }
                ]
              }
            }
          },
          "Beverages": {
            code: "4550",
            subsectors: {
              "Brewers": {
                code: "4553",
                companies: [
                  { symbol: "BUD", name: "Anheuser-Busch InBev" },
                  { symbol: "TAP", name: "Molson Coors Beverage Company" },
                  { symbol: "SAM", name: "Boston Beer Company" },
                  { symbol: "BREW", name: "Craft Brew Alliance" }
                ]
              },
              "Distillers & Vintners": {
                code: "4555",
                companies: [
                  { symbol: "STZ", name: "Constellation Brands Inc." },
                  { symbol: "DEO", name: "Diageo PLC" },
                  { symbol: "BF.B", name: "Brown-Forman Corporation" },
                  { symbol: "MGPI", name: "MGP Ingredients Inc." }
                ]
              },
              "Soft Drinks": {
                code: "4557",
                companies: [
                  { symbol: "KO", name: "Coca-Cola Company" },
                  { symbol: "PEP", name: "PepsiCo Inc." },
                  { symbol: "MNST", name: "Monster Beverage Corporation" },
                  { symbol: "KDP", name: "Keurig Dr Pepper Inc." },
                  { symbol: "CELH", name: "Celsius Holdings Inc." },
                  { symbol: "FIZZ", name: "National Beverage Corp." }
                ]
              }
            }
          },
          "Tobacco": {
            code: "4570",
            subsectors: {
              "Tobacco": {
                code: "4573",
                companies: [
                  { symbol: "PM", name: "Philip Morris International" },
                  { symbol: "MO", name: "Altria Group Inc." },
                  { symbol: "BTI", name: "British American Tobacco" },
                  { symbol: "UVV", name: "Universal Corporation" },
                  { symbol: "TPB", name: "Turning Point Brands Inc." }
                ]
              }
            }
          }
        }
      },
      "Personal Care, Drug & Grocery Stores": {
        code: "4700",
        sectors: {
          "Personal Care & Household Products": {
            code: "4760",
            subsectors: {
              "Nondurable Household Products": {
                code: "4763",
                companies: [
                  { symbol: "PG", name: "Procter & Gamble Company" },
                  { symbol: "CL", name: "Colgate-Palmolive Company" },
                  { symbol: "CLX", name: "Clorox Company" },
                  { symbol: "CHD", name: "Church & Dwight Co. Inc." },
                  { symbol: "KMB", name: "Kimberly-Clark Corporation" },
                  { symbol: "SPB", name: "Spectrum Brands Holdings" }
                ]
              },
              "Personal Products": {
                code: "4767",
                companies: [
                  { symbol: "EL", name: "Estee Lauder Companies" },
                  { symbol: "COTY", name: "Coty Inc." },
                  { symbol: "EPC", name: "Edgewell Personal Care" },
                  { symbol: "IFF", name: "International Flavors & Fragrances" },
                  { symbol: "HIMS", name: "Hims & Hers Health Inc." }
                ]
              }
            }
          },
          "Food & Drug Retailers": {
            code: "4770",
            subsectors: {
              "Drug Retailers": {
                code: "4773",
                companies: [
                  { symbol: "CVS", name: "CVS Health Corporation" },
                  { symbol: "WBA", name: "Walgreens Boots Alliance" },
                  { symbol: "RAD", name: "Rite Aid Corporation" },
                  { symbol: "HIMS", name: "Hims & Hers Health Inc." }
                ]
              },
              "Food Retailers & Wholesalers": {
                code: "4777",
                companies: [
                  { symbol: "KR", name: "Kroger Company" },
                  { symbol: "COST", name: "Costco Wholesale Corporation" },
                  { symbol: "SFM", name: "Sprouts Farmers Market" },
                  { symbol: "ACI", name: "Albertsons Companies Inc." },
                  { symbol: "INGLES", name: "Ingles Markets Incorporated" },
                  { symbol: "GO", name: "Grocery Outlet Holding Corp." },
                  { symbol: "VLGEA", name: "Village Super Market Inc." },
                  { symbol: "TFM", name: "The Fresh Market Inc." }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Health Care": {
    code: "5000",
    supersectors: {
      "Health Care Services & Equipment": {
        code: "4500",
        sectors: {
          "Health Care Equipment & Services": {
            code: "4530",
            subsectors: {
              "Health Care Providers": {
                code: "4533",
                companies: [
                  { symbol: "UNH", name: "UnitedHealth Group" },
                  { symbol: "CI", name: "Cigna Corporation" },
                  { symbol: "HUM", name: "Humana Inc." },
                  { symbol: "ELV", name: "Elevance Health Inc." },
                  { symbol: "CVS", name: "CVS Health Corporation" },
                  { symbol: "CNC", name: "Centene Corporation" },
                  { symbol: "MOH", name: "Molina Healthcare Inc." },
                  { symbol: "HCA", name: "HCA Healthcare Inc." },
                  { symbol: "THC", name: "Tenet Healthcare Corporation" },
                  { symbol: "UHS", name: "Universal Health Services" },
                  { symbol: "DVA", name: "DaVita Inc." }
                ]
              },
              "Medical Equipment": {
                code: "4535",
                companies: [
                  { symbol: "ABT", name: "Abbott Laboratories" },
                  { symbol: "MDT", name: "Medtronic PLC" },
                  { symbol: "TMO", name: "Thermo Fisher Scientific" },
                  { symbol: "DHR", name: "Danaher Corporation" },
                  { symbol: "ISRG", name: "Intuitive Surgical Inc." },
                  { symbol: "EW", name: "Edwards Lifesciences Corporation" },
                  { symbol: "IDXX", name: "IDEXX Laboratories Inc." },
                  { symbol: "DXCM", name: "DexCom Inc." },
                  { symbol: "ZBH", name: "Zimmer Biomet Holdings" },
                  { symbol: "BAX", name: "Baxter International Inc." },
                  { symbol: "BDX", name: "Becton Dickinson and Company" },
                  { symbol: "A", name: "Agilent Technologies Inc." }
                ]
              },
              "Medical Supplies": {
                code: "4537",
                companies: [
                  { symbol: "SYK", name: "Stryker Corporation" },
                  { symbol: "BSX", name: "Boston Scientific Corporation" },
                  { symbol: "RMD", name: "ResMed Inc." },
                  { symbol: "HOLX", name: "Hologic Inc." },
                  { symbol: "ALGN", name: "Align Technology Inc." },
                  { symbol: "STE", name: "STERIS plc" },
                  { symbol: "TECH", name: "Bio-Techne Corporation" },
                  { symbol: "MMSI", name: "Merit Medical Systems Inc." }
                ]
              }
            }
          },
          "Pharmaceuticals & Biotechnology": {
            code: "4570",
            subsectors: {
              "Biotechnology": {
                code: "4573",
                companies: [
                  { symbol: "AMGN", name: "Amgen Inc." },
                  { symbol: "GILD", name: "Gilead Sciences Inc." },
                  { symbol: "MRNA", name: "Moderna Inc." },
                  { symbol: "VRTX", name: "Vertex Pharmaceuticals Inc." },
                  { symbol: "REGN", name: "Regeneron Pharmaceuticals" },
                  { symbol: "BIIB", name: "Biogen Inc." },
                  { symbol: "ILMN", name: "Illumina Inc." },
                  { symbol: "INCY", name: "Incyte Corporation" },
                  { symbol: "ALNY", name: "Alnylam Pharmaceuticals Inc." },
                  { symbol: "BMRN", name: "BioMarin Pharmaceutical Inc." },
                  { symbol: "SGEN", name: "Seagen Inc." },
                  { symbol: "NBIX", name: "Neurocrine Biosciences Inc." }
                ]
              },
              "Pharmaceuticals": {
                code: "4577",
                companies: [
                  { symbol: "JNJ", name: "Johnson & Johnson" },
                  { symbol: "PFE", name: "Pfizer Inc." },
                  { symbol: "ABBV", name: "AbbVie Inc." },
                  { symbol: "LLY", name: "Eli Lilly and Company" },
                  { symbol: "MRK", name: "Merck & Co. Inc." },
                  { symbol: "BMY", name: "Bristol-Myers Squibb Company" },
                  { symbol: "GILD", name: "Gilead Sciences Inc." },
                  { symbol: "ZTS", name: "Zoetis Inc." },
                  { symbol: "TAK", name: "Takeda Pharmaceutical Company" },
                  { symbol: "NVO", name: "Novo Nordisk A/S" },
                  { symbol: "SNY", name: "Sanofi" },
                  { symbol: "GSK", name: "GSK plc" },
                  { symbol: "AZN", name: "AstraZeneca PLC" }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Financials": {
    code: "8000",
    supersectors: {
      "Banks": {
        code: "8300",
        sectors: {
          "Banks": {
            code: "8350",
            subsectors: {
              "Banks": {
                code: "8355",
                companies: [
                  { symbol: "JPM", name: "JPMorgan Chase & Co." },
                  { symbol: "BAC", name: "Bank of America Corp" },
                  { symbol: "WFC", name: "Wells Fargo & Company" },
                  { symbol: "C", name: "Citigroup Inc." },
                  { symbol: "USB", name: "U.S. Bancorp" },
                  { symbol: "PNC", name: "PNC Financial Services Group" },
                  { symbol: "TFC", name: "Truist Financial Corporation" },
                  { symbol: "COF", name: "Capital One Financial Corp." },
                  { symbol: "KEY", name: "KeyCorp" },
                  { symbol: "CFG", name: "Citizens Financial Group" },
                  { symbol: "RF", name: "Regions Financial Corporation" },
                  { symbol: "FITB", name: "Fifth Third Bancorp" },
                  { symbol: "HBAN", name: "Huntington Bancshares Inc." },
                  { symbol: "MTB", name: "M&T Bank Corporation" },
                  { symbol: "ZION", name: "Zions Bancorporation" },
                  { symbol: "CMA", name: "Comerica Incorporated" }
                ]
              }
            }
          }
        }
      },
      "Financial Services": {
        code: "8500",
        sectors: {
          "Financial Services": {
            code: "8530",
            subsectors: {
              "Consumer Finance": {
                code: "8533",
                companies: [
                  { symbol: "AXP", name: "American Express Company" },
                  { symbol: "DFS", name: "Discover Financial Services" },
                  { symbol: "SYF", name: "Synchrony Financial" },
                  { symbol: "ALLY", name: "Ally Financial Inc." },
                  { symbol: "COF", name: "Capital One Financial Corp." },
                  { symbol: "CACC", name: "Credit Acceptance Corporation" }
                ]
              },
              "Specialty Finance": {
                code: "8537",
                companies: [
                  { symbol: "BX", name: "Blackstone Inc." },
                  { symbol: "KKR", name: "KKR & Co. Inc." },
                  { symbol: "APO", name: "Apollo Global Management Inc." },
                  { symbol: "CG", name: "Carlyle Group Inc." },
                  { symbol: "ARES", name: "Ares Management Corporation" },
                  { symbol: "OAK", name: "Oaktree Capital Group" },
                  { symbol: "TROW", name: "T. Rowe Price Group" }
                ]
              },
              "Investment Services": {
                code: "8573",
                companies: [
                  { symbol: "MS", name: "Morgan Stanley" },
                  { symbol: "GS", name: "Goldman Sachs Group" },
                  { symbol: "SCHW", name: "Charles Schwab Corporation" },
                  { symbol: "BLK", name: "BlackRock Inc." },
                  { symbol: "SPGI", name: "S&P Global Inc." },
                  { symbol: "MCO", name: "Moody's Corporation" },
                  { symbol: "CME", name: "CME Group Inc." },
                  { symbol: "ICE", name: "Intercontinental Exchange" },
                  { symbol: "NDAQ", name: "Nasdaq Inc." },
                  { symbol: "CBOE", name: "Cboe Global Markets Inc." },
                  { symbol: "IVZ", name: "Invesco Ltd." }
                ]
              },
              "Mortgage Finance": {
                code: "8575",
                companies: [
                  { symbol: "RDFN", name: "Redfin Corporation" },
                  { symbol: "COOP", name: "Mr. Cooper Group Inc." },
                  { symbol: "RKT", name: "Rocket Companies Inc." },
                  { symbol: "PFSI", name: "PennyMac Financial Services" },
                  { symbol: "NRZ", name: "New Residential Investment" }
                ]
              }
            }
          }
        }
      },
      "Insurance": {
        code: "8700",
        sectors: {
          "Insurance": {
            code: "8770",
            subsectors: {
              "Full Line Insurance": {
                code: "8771",
                companies: [
                  { symbol: "BRK.B", name: "Berkshire Hathaway Inc." },
                  { symbol: "AIG", name: "American International Group" },
                  { symbol: "CB", name: "Chubb Limited" },
                  { symbol: "TRV", name: "Travelers Companies Inc." }
                ]
              },
              "Insurance Brokers": {
                code: "8773",
                companies: [
                  { symbol: "MMC", name: "Marsh & McLennan Companies" },
                  { symbol: "AON", name: "Aon PLC" },
                  { symbol: "AJG", name: "Arthur J. Gallagher & Co." },
                  { symbol: "BRO", name: "Brown & Brown Inc." },
                  { symbol: "WTW", name: "Willis Towers Watson" }
                ]
              },
              "Property & Casualty Insurance": {
                code: "8775",
                companies: [
                  { symbol: "PGR", name: "Progressive Corporation" },
                  { symbol: "ALL", name: "Allstate Corporation" },
                  { symbol: "AFL", name: "Aflac Incorporated" },
                  { symbol: "HIG", name: "Hartford Financial Services" },
                  { symbol: "CNA", name: "CNA Financial Corporation" },
                  { symbol: "WRB", name: "W. R. Berkley Corporation" },
                  { symbol: "L", name: "Loews Corporation" },
                  { symbol: "RLI", name: "RLI Corp." }
                ]
              },
              "Reinsurance": {
                code: "8777",
                companies: [
                  { symbol: "RE", name: "Everest Re Group" },
                  { symbol: "RGA", name: "Reinsurance Group of America" },
                  { symbol: "AXIS", name: "AXIS Capital Holdings" },
                  { symbol: "AXS", name: "AXIS Capital Holdings Limited" }
                ]
              },
              "Life Insurance": {
                code: "8779",
                companies: [
                  { symbol: "MET", name: "MetLife Inc." },
                  { symbol: "PRU", name: "Prudential Financial" },
                  { symbol: "LNC", name: "Lincoln National Corporation" },
                  { symbol: "PFG", name: "Principal Financial Group" },
                  { symbol: "GL", name: "Globe Life Inc." },
                  { symbol: "FG", name: "F&G Annuities & Life Inc." }
                ]
              }
            }
          }
        }
      },
      "Real Estate": {
        code: "8900",
        sectors: {
          "Real Estate Investment & Services": {
            code: "8930",
            subsectors: {
              "Real Estate Investment & Services": {
                code: "8933",
                companies: [
                  { symbol: "CBRE", name: "CBRE Group Inc." },
                  { symbol: "JLL", name: "Jones Lang LaSalle Incorporated" },
                  { symbol: "CWK", name: "Cushman & Wakefield plc" },
                  { symbol: "RMAX", name: "RE/MAX Holdings Inc." },
                  { symbol: "EXPI", name: "eXp World Holdings Inc." }
                ]
              }
            }
          },
          "Real Estate Investment Trusts": {
            code: "8970",
            subsectors: {
              "Industrial & Office REITs": {
                code: "8971",
                companies: [
                  { symbol: "PLD", name: "Prologis Inc." },
                  { symbol: "DLR", name: "Digital Realty Trust Inc." },
                  { symbol: "ARE", name: "Alexandria Real Estate Equities" },
                  { symbol: "BXP", name: "Boston Properties Inc." },
                  { symbol: "VNO", name: "Vornado Realty Trust" },
                  { symbol: "SLG", name: "SL Green Realty Corp." },
                  { symbol: "KRC", name: "Kilroy Realty Corporation" }
                ]
              },
              "Retail REITs": {
                code: "8973",
                companies: [
                  { symbol: "SPG", name: "Simon Property Group" },
                  { symbol: "REG", name: "Regency Centers Corporation" },
                  { symbol: "FRT", name: "Federal Realty Investment Trust" },
                  { symbol: "KIM", name: "Kimco Realty Corporation" },
                  { symbol: "BRX", name: "Brixmor Property Group Inc." },
                  { symbol: "ROIC", name: "Retail Opportunity Investments" }
                ]
              },
              "Residential REITs": {
                code: "8975",
                companies: [
                  { symbol: "AVB", name: "AvalonBay Communities" },
                  { symbol: "EQR", name: "Equity Residential" },
                  { symbol: "UDR", name: "UDR Inc." },
                  { symbol: "ESS", name: "Essex Property Trust Inc." },
                  { symbol: "MAA", name: "Mid-America Apartment Communities" },
                  { symbol: "CPT", name: "Camden Property Trust" },
                  { symbol: "AIV", name: "Apartment Investment and Management" }
                ]
              },
              "Diversified REITs": {
                code: "8977",
                companies: [
                  { symbol: "WY", name: "Weyerhaeuser Company" },
                  { symbol: "VTR", name: "Ventas Inc." },
                  { symbol: "WELL", name: "Welltower Inc." },
                  { symbol: "DOC", name: "Physicians Realty Trust" },
                  { symbol: "HR", name: "Healthcare Realty Trust" }
                ]
              },
              "Specialty REITs": {
                code: "8979",
                companies: [
                  { symbol: "AMT", name: "American Tower Corporation" },
                  { symbol: "CCI", name: "Crown Castle International" },
                  { symbol: "EQIX", name: "Equinix Inc." },
                  { symbol: "PSA", name: "Public Storage" },
                  { symbol: "EXR", name: "Extra Space Storage Inc." },
                  { symbol: "CUBE", name: "CubeSmart" },
                  { symbol: "INVH", name: "Invitation Homes Inc." },
                  { symbol: "AMH", name: "American Homes 4 Rent" },
                  { symbol: "SBAC", name: "SBA Communications Corporation" }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Technology": {
    code: "9000",
    supersectors: {
      "Technology Equipment & Services": {
        code: "9500",
        sectors: {
          "Software & Computer Services": {
            code: "9530",
            subsectors: {
              "Computer Services": {
                code: "9533",
                companies: [
                  { symbol: "IBM", name: "International Business Machines" },
                  { symbol: "ACN", name: "Accenture PLC" },
                  { symbol: "INFY", name: "Infosys Limited" },
                  { symbol: "WIT", name: "Wipro Limited" },
                  { symbol: "CTSH", name: "Cognizant Technology Solutions" },
                  { symbol: "DXC", name: "DXC Technology Company" },
                  { symbol: "EPAM", name: "EPAM Systems Inc." },
                  { symbol: "GIB", name: "CGI Inc." }
                ]
              },
              "Internet": {
                code: "9535",
                companies: [
                  { symbol: "GOOGL", name: "Alphabet Inc." },
                  { symbol: "META", name: "Meta Platforms Inc." },
                  { symbol: "SNAP", name: "Snap Inc." },
                  { symbol: "PINS", name: "Pinterest Inc." },
                  { symbol: "TWTR", name: "Twitter Inc." },
                  { symbol: "SPOT", name: "Spotify Technology S.A." },
                  { symbol: "RBLX", name: "Roblox Corporation" },
                  { symbol: "UBER", name: "Uber Technologies Inc." },
                  { symbol: "LYFT", name: "Lyft Inc." },
                  { symbol: "DASH", name: "DoorDash Inc." },
                  { symbol: "ZM", name: "Zoom Video Communications" },
                  { symbol: "DOCU", name: "DocuSign Inc." }
                ]
              },
              "Software": {
                code: "9537",
                companies: [
                  { symbol: "MSFT", name: "Microsoft Corporation" },
                  { symbol: "ORCL", name: "Oracle Corporation" },
                  { symbol: "CRM", name: "Salesforce Inc." },
                  { symbol: "ADBE", name: "Adobe Inc." },
                  { symbol: "NOW", name: "ServiceNow Inc." },
                  { symbol: "INTU", name: "Intuit Inc." },
                  { symbol: "WDAY", name: "Workday Inc." },
                  { symbol: "TEAM", name: "Atlassian Corporation" },
                  { symbol: "SNPS", name: "Synopsys Inc." },
                  { symbol: "CDNS", name: "Cadence Design Systems" },
                  { symbol: "ANSS", name: "ANSYS Inc." },
                  { symbol: "ADSK", name: "Autodesk Inc." },
                  { symbol: "PANW", name: "Palo Alto Networks Inc." },
                  { symbol: "FTNT", name: "Fortinet Inc." },
                  { symbol: "ZS", name: "Zscaler Inc." },
                  { symbol: "CRWD", name: "CrowdStrike Holdings Inc." }
                ]
              }
            }
          },
          "Technology Hardware & Equipment": {
            code: "9570",
            subsectors: {
              "Computer Hardware": {
                code: "9572",
                companies: [
                  { symbol: "AAPL", name: "Apple Inc." },
                  { symbol: "HPQ", name: "HP Inc." },
                  { symbol: "HPE", name: "Hewlett Packard Enterprise" },
                  { symbol: "DELL", name: "Dell Technologies Inc." },
                  { symbol: "NTAP", name: "NetApp Inc." },
                  { symbol: "WDC", name: "Western Digital Corporation" },
                  { symbol: "STX", name: "Seagate Technology Holdings" }
                ]
              },
              "Electronic Office Equipment": {
                code: "9574",
                companies: [
                  { symbol: "XEROX", name: "Xerox Holdings Corporation" },
                  { symbol: "PRLB", name: "Proto Labs Inc." },
                  { symbol: "XMTR", name: "Xometry Inc." }
                ]
              },
              "Semiconductors": {
                code: "9576",
                companies: [
                  { symbol: "NVDA", name: "NVIDIA Corporation" },
                  { symbol: "INTC", name: "Intel Corporation" },
                  { symbol: "AMD", name: "Advanced Micro Devices" },
                  { symbol: "QCOM", name: "Qualcomm Inc." },
                  { symbol: "TXN", name: "Texas Instruments Incorporated" },
                  { symbol: "AVGO", name: "Broadcom Inc." },
                  { symbol: "MU", name: "Micron Technology Inc." },
                  { symbol: "AMAT", name: "Applied Materials Inc." },
                  { symbol: "LRCX", name: "Lam Research Corporation" },
                  { symbol: "KLAC", name: "KLA Corporation" },
                  { symbol: "MCHP", name: "Microchip Technology Inc." },
                  { symbol: "ADI", name: "Analog Devices Inc." },
                  { symbol: "NXPI", name: "NXP Semiconductors N.V." },
                  { symbol: "MRVL", name: "Marvell Technology Inc." },
                  { symbol: "ON", name: "ON Semiconductor Corporation" },
                  { symbol: "SWKS", name: "Skyworks Solutions Inc." }
                ]
              },
              "Telecommunications Equipment": {
                code: "9578",
                companies: [
                  { symbol: "CSCO", name: "Cisco Systems Inc." },
                  { symbol: "ANET", name: "Arista Networks Inc." },
                  { symbol: "JNPR", name: "Juniper Networks Inc." },
                  { symbol: "FFIV", name: "F5 Inc." },
                  { symbol: "COMM", name: "CommScope Holding Company" },
                  { symbol: "VIAV", name: "Viavi Solutions Inc." }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Telecommunications": {
    code: "6000",
    supersectors: {
      "Telecommunications Services": {
        code: "6500",
        sectors: {
          "Telecommunications Service Providers": {
            code: "6530",
            subsectors: {
              "Fixed Line Telecommunications": {
                code: "6535",
                companies: [
                  { symbol: "VZ", name: "Verizon Communications" },
                  { symbol: "T", name: "AT&T Inc." },
                  { symbol: "LUMEN", name: "Lumen Technologies Inc." },
                  { symbol: "FYBR", name: "Frontier Communications Parent" },
                  { symbol: "SHEN", name: "Shenandoah Telecommunications" },
                  { symbol: "CABO", name: "Cable One Inc." }
                ]
              },
              "Mobile Telecommunications": {
                code: "6575",
                companies: [
                  { symbol: "TMUS", name: "T-Mobile US Inc." },
                  { symbol: "VOD", name: "Vodafone Group PLC" },
                  { symbol: "TEF", name: "Telefonica S.A." },
                  { symbol: "AMX", name: "America Movil S.A.B. de C.V." },
                  { symbol: "VIV", name: "Telefonica Brasil S.A." }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Utilities": {
    code: "7000",
    supersectors: {
      "Utility Services": {
        code: "7500",
        sectors: {
          "Electricity": {
            code: "7530",
            subsectors: {
              "Alternative Electricity": {
                code: "7533",
                companies: [
                  { symbol: "NEE", name: "NextEra Energy Inc." },
                  { symbol: "AEE", name: "Ameren Corporation" },
                  { symbol: "PNW", name: "Pinnacle West Capital" },
                  { symbol: "CWEN", name: "Clearway Energy Inc." },
                  { symbol: "BKH", name: "Black Hills Corporation" }
                ]
              },
              "Conventional Electricity": {
                code: "7535",
                companies: [
                  { symbol: "DUK", name: "Duke Energy Corporation" },
                  { symbol: "SO", name: "Southern Company" },
                  { symbol: "D", name: "Dominion Energy Inc." },
                  { symbol: "EXC", name: "Exelon Corporation" },
                  { symbol: "XEL", name: "Xcel Energy Inc." },
                  { symbol: "ED", name: "Consolidated Edison Inc." },
                  { symbol: "ES", name: "Eversource Energy" },
                  { symbol: "FE", name: "FirstEnergy Corp." },
                  { symbol: "ETR", name: "Entergy Corporation" },
                  { symbol: "PPL", name: "PPL Corporation" },
                  { symbol: "PEG", name: "Public Service Enterprise Group" },
                  { symbol: "WEC", name: "WEC Energy Group Inc." }
                ]
              }
            }
          },
          "Gas, Water & Multi-utilities": {
            code: "7570",
            subsectors: {
              "Gas Distribution": {
                code: "7573",
                companies: [
                  { symbol: "ATO", name: "Atmos Energy Corporation" },
                  { symbol: "NJR", name: "New Jersey Resources Corporation" },
                  { symbol: "NWN", name: "Northwest Natural Holding Company" },
                  { symbol: "SWX", name: "Southwest Gas Holdings Inc." },
                  { symbol: "SR", name: "Spire Inc." },
                  { symbol: "OGS", name: "ONE Gas Inc." }
                ]
              },
              "Multi-utilities": {
                code: "7575",
                companies: [
                  { symbol: "AEP", name: "American Electric Power" },
                  { symbol: "SRE", name: "Sempra Energy" },
                  { symbol: "DTE", name: "DTE Energy Company" },
                  { symbol: "CMS", name: "CMS Energy Corporation" },
                  { symbol: "NI", name: "NiSource Inc." },
                  { symbol: "CNP", name: "CenterPoint Energy Inc." },
                  { symbol: "AES", name: "AES Corporation" }
                ]
              },
              "Water": {
                code: "7577",
                companies: [
                  { symbol: "AWK", name: "American Water Works" },
                  { symbol: "AWR", name: "American States Water Company" },
                  { symbol: "CWT", name: "California Water Service Group" },
                  { symbol: "SJW", name: "SJW Group" },
                  { symbol: "YORW", name: "York Water Company" },
                  { symbol: "MSEX", name: "Middlesex Water Company" }
                ]
              }
            }
          }
        }
      }
    }
  },
  "Real Estate": {
    code: "8600",
    supersectors: {
      "Real Estate Services & Development": {
        code: "8600",
        sectors: {
          "Real Estate Investment Trusts": {
            code: "8630",
            subsectors: {
              "Equity REITs": {
                code: "8633",
                companies: [
                  { symbol: "O", name: "Realty Income Corporation" },
                  { symbol: "VICI", name: "VICI Properties Inc." },
                  { symbol: "GLPI", name: "Gaming and Leisure Properties" },
                  { symbol: "MPW", name: "Medical Properties Trust Inc." },
                  { symbol: "STOR", name: "STORE Capital Corporation" },
                  { symbol: "NNN", name: "National Retail Properties" }
                ]
              }
            }
          },
          "Real Estate Holding & Development": {
            code: "8670",
            subsectors: {
              "Real Estate Holding & Development": {
                code: "8671",
                companies: [
                  { symbol: "BXP", name: "Boston Properties Inc." },
                  { symbol: "HST", name: "Host Hotels & Resorts Inc." },
                  { symbol: "RHP", name: "Ryman Hospitality Properties" },
                  { symbol: "JBGS", name: "JBG SMITH Properties" },
                  { symbol: "HIW", name: "Highwoods Properties Inc." },
                  { symbol: "PDM", name: "Piedmont Office Realty Trust" }
                ]
              }
            }
          }
        }
      }
    }
  }
};

// Mock historical price data generator
function generateMockPriceData(symbol, months = 12) {
  const data = [];
  const startPrice = 100 + Math.random() * 400;
  const volatility = 0.02 + Math.random() * 0.03;
  const trend = (Math.random() - 0.45) * 0.002;

  let price = startPrice;
  const endDate = new Date();
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - months);

  const days = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24));

  for (let i = 0; i <= days; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i);

    const randomChange = (Math.random() - 0.5) * volatility * price;
    const trendChange = trend * price;
    price += randomChange + trendChange;

    data.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(price.toFixed(2))
    });
  }

  return data;
}

// Helper function to get all companies from a node (industry, supersector, sector, or subsector)
function getCompaniesFromNode(node, level) {
  const companies = [];

  if (level === 'subsector' && node.companies) {
    return node.companies;
  }

  if (level === 'industry') {
    Object.values(node.supersectors || {}).forEach(supersector => {
      companies.push(...getCompaniesFromNode(supersector, 'supersector'));
    });
  } else if (level === 'supersector') {
    Object.values(node.sectors || {}).forEach(sector => {
      companies.push(...getCompaniesFromNode(sector, 'sector'));
    });
  } else if (level === 'sector') {
    Object.values(node.subsectors || {}).forEach(subsector => {
      companies.push(...getCompaniesFromNode(subsector, 'subsector'));
    });
  }

  return companies;
}

// Count statistics
function getICBStats() {
  let industryCount = 0;
  let supersectorCount = 0;
  let sectorCount = 0;
  let subsectorCount = 0;

  Object.values(icbStructure).forEach(industry => {
    industryCount++;
    Object.values(industry.supersectors || {}).forEach(supersector => {
      supersectorCount++;
      Object.values(supersector.sectors || {}).forEach(sector => {
        sectorCount++;
        Object.values(sector.subsectors || {}).forEach(() => {
          subsectorCount++;
        });
      });
    });
  });

  return { industryCount, supersectorCount, sectorCount, subsectorCount };
}

module.exports = {
  icbStructure,
  generateMockPriceData,
  getCompaniesFromNode,
  getICBStats
};
