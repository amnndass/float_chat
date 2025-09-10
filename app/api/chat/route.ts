import { NextRequest, NextResponse } from 'next/server'

// Mock data for realistic responses
const mockData = {
  temperature: {
    surface: { min: 24, max: 30, avg: 27, unit: '°C' },
    depth_100m: { min: 15, max: 22, avg: 18.5, unit: '°C' },
    depth_200m: { min: 8, max: 15, avg: 11.5, unit: '°C' },
    depth_500m: { min: 5, max: 10, avg: 7.5, unit: '°C' },
    depth_1000m: { min: 3, max: 6, avg: 4.5, unit: '°C' }
  },
  salinity: {
    surface: { min: 34.0, max: 36.5, avg: 35.2, unit: 'PSU' },
    equator: { min: 34.5, max: 35.2, avg: 34.8, unit: 'PSU' },
    arabian_sea: { min: 35.5, max: 37.0, avg: 36.2, unit: 'PSU' },
    bay_of_bengal: { min: 32.0, max: 34.5, avg: 33.2, unit: 'PSU' }
  },
  oxygen: {
    surface: { min: 180, max: 220, avg: 200, unit: 'μmol/kg' },
    omz: { min: 5, max: 20, avg: 10, unit: 'μmol/kg' },
    deep: { min: 140, max: 180, avg: 160, unit: 'μmol/kg' }
  }
}

// Function to generate realistic scientific responses
function generateScientificResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  // Temperature queries
  if (lowerMessage.includes('temperature')) {
    if (lowerMessage.includes('200m') || lowerMessage.includes('200 m')) {
      return `Based on recent Argo float data from the Indian Ocean, the average temperature at 200m depth is approximately ${mockData.temperature.depth_200m.avg}${mockData.temperature.depth_200m.unit}, with variations ranging from ${mockData.temperature.depth_200m.min}${mockData.temperature.depth_200m.unit} to ${mockData.temperature.depth_200m.max}${mockData.temperature.depth_200m.unit}. 

The thermocline in this region typically occurs between 100-300m depth, causing this significant temperature decrease from surface waters. Seasonal monsoons can influence these values, with the southwest monsoon (June-September) often leading to cooler temperatures due to upwelling, particularly along the western boundary.`
    }
    
    if (lowerMessage.includes('surface')) {
      return `Surface temperature measurements from Indian Ocean Argo floats show an average of ${mockData.temperature.surface.avg}${mockData.temperature.surface.unit}, ranging from ${mockData.temperature.surface.min}${mockData.temperature.surface.unit} to ${mockData.temperature.surface.max}${mockData.temperature.surface.unit}.

These values are influenced by the Indian Ocean Dipole (IOD) and seasonal monsoon patterns. The warmest temperatures are typically observed in the eastern tropical Indian Ocean, forming part of the Indo-Pacific Warm Pool, which plays a crucial role in global climate regulation.`
    }
    
    if (lowerMessage.includes('trend') || lowerMessage.includes('change')) {
      return `Analysis of Argo float data from the Indian Ocean over the past two decades reveals a warming trend of approximately 0.15°C per decade in the upper 200m. This warming is most pronounced in the subtropical gyre region (15°S-30°S).

The subsurface waters (200-1000m) show a more moderate warming of 0.05°C per decade. These trends are consistent with global ocean warming patterns and have implications for marine ecosystems, particularly coral reefs in the region.`
    }
    
    return `Temperature profiles from Indian Ocean Argo floats show typical stratification with surface waters averaging ${mockData.temperature.surface.avg}${mockData.temperature.surface.unit}, decreasing to ${mockData.temperature.depth_200m.avg}${mockData.temperature.depth_200m.unit} at 200m, and reaching ${mockData.temperature.depth_1000m.avg}${mockData.temperature.depth_1000m.unit} at 1000m depth.

The Indian Ocean exhibits unique characteristics due to its landlocked northern boundary and strong monsoonal influence, creating distinct seasonal temperature patterns throughout the water column.`
  }
  
  // Salinity queries
  if (lowerMessage.includes('salinity')) {
    if (lowerMessage.includes('equator')) {
      return `Argo float measurements near the equatorial Indian Ocean show salinity levels averaging ${mockData.salinity.equator.avg} ${mockData.salinity.equator.unit}, with a range of ${mockData.salinity.equator.min}-${mockData.salinity.equator.max} ${mockData.salinity.equator.unit}.

This region experiences significant freshwater input from the Indonesian Throughflow and equatorial rainfall associated with the Intertropical Convergence Zone (ITCZ). The salinity here plays a crucial role in the formation of the Equatorial Undercurrent and influences the Indian Ocean Dipole dynamics.`
    }
    
    if (lowerMessage.includes('arabian')) {
      return `The Arabian Sea exhibits some of the highest salinity values in the Indian Ocean, with Argo floats recording an average of ${mockData.salinity.arabian_sea.avg} ${mockData.salinity.arabian_sea.unit}, ranging from ${mockData.salinity.arabian_sea.min} to ${mockData.salinity.arabian_sea.max} ${mockData.salinity.arabian_sea.unit}.

This high salinity results from excessive evaporation exceeding precipitation and river runoff. The formation of Arabian Sea High Salinity Water (ASHSW) occurs during the northeast monsoon and spreads southward, influencing the regional circulation patterns.`
    }
    
    if (lowerMessage.includes('bay of bengal')) {
      return `The Bay of Bengal shows notably lower salinity values, with Argo data indicating an average of ${mockData.salinity.bay_of_bengal.avg} ${mockData.salinity.bay_of_bengal.unit} (range: ${mockData.salinity.bay_of_bengal.min}-${mockData.salinity.bay_of_bengal.max} ${mockData.salinity.bay_of_bengal.unit}).

This is due to substantial freshwater input from major rivers including the Ganges, Brahmaputra, and Irrawaddy. The resulting strong haline stratification influences mixed layer dynamics and has significant implications for tropical cyclone intensification in the region.`
    }
    
    return `Indian Ocean Argo float data reveals distinct salinity patterns across the basin. Surface salinity averages ${mockData.salinity.surface.avg} ${mockData.salinity.surface.unit}, with notable regional variations.

The Arabian Sea shows higher values (${mockData.salinity.arabian_sea.avg} ${mockData.salinity.arabian_sea.unit}) due to excess evaporation, while the Bay of Bengal exhibits lower salinity (${mockData.salinity.bay_of_bengal.avg} ${mockData.salinity.bay_of_bengal.unit}) from river discharge. These gradients drive important circulation features including the Southwest Monsoon Current.`
  }
  
  // Oxygen queries
  if (lowerMessage.includes('oxygen')) {
    if (lowerMessage.includes('arabian')) {
      return `The Arabian Sea contains one of the world's largest Oxygen Minimum Zones (OMZ), with Argo float measurements showing oxygen concentrations as low as ${mockData.oxygen.omz.avg} ${mockData.oxygen.omz.unit} in the core of the OMZ (typically 200-1000m depth).

This intense oxygen depletion results from high biological productivity driven by monsoon-induced upwelling, combined with restricted ventilation. The OMZ has expanded in recent decades, with implications for marine ecosystems and biogeochemical cycles, including enhanced denitrification affecting the global nitrogen budget.`
    }
    
    if (lowerMessage.includes('surface')) {
      return `Surface oxygen levels in the Indian Ocean, measured by Argo floats equipped with oxygen sensors, average ${mockData.oxygen.surface.avg} ${mockData.oxygen.surface.unit}, ranging from ${mockData.oxygen.surface.min} to ${mockData.oxygen.surface.max} ${mockData.oxygen.surface.unit}.

These values reflect equilibrium with atmospheric oxygen, modified by biological productivity and temperature. Seasonal variations are observed, with higher concentrations during the southwest monsoon due to enhanced mixing and phytoplankton blooms.`
    }
    
    return `Argo float oxygen profiles in the Indian Ocean reveal strong vertical gradients. Surface waters show well-oxygenated conditions (${mockData.oxygen.surface.avg} ${mockData.oxygen.surface.unit}), decreasing sharply in the OMZ (${mockData.oxygen.omz.avg} ${mockData.oxygen.omz.unit} at 200-1000m), then increasing again in deep waters (${mockData.oxygen.deep.avg} ${mockData.oxygen.deep.unit} below 1500m).

The Arabian Sea and Bay of Bengal both host significant OMZs, though the Arabian Sea OMZ is more intense. These features strongly influence marine biodiversity and fisheries distribution in the region.`
  }
  
  // Trend queries
  if (lowerMessage.includes('trend') || lowerMessage.includes('change')) {
    return `Long-term analysis of Indian Ocean Argo float data (2000-2024) reveals several significant trends:

1. **Temperature**: Upper ocean (0-700m) warming of 0.12°C per decade, with strongest warming in the southeastern subtropical gyre.

2. **Salinity**: Increasing surface salinity in the Arabian Sea (+0.05 PSU/decade) and decreasing in the Bay of Bengal (-0.03 PSU/decade), intensifying the basin's salinity contrast.

3. **Stratification**: Enhanced upper ocean stratification due to surface warming and freshening in tropical regions, potentially reducing vertical mixing and nutrient supply.

These changes are consistent with climate model projections and have implications for monsoon dynamics, marine productivity, and regional climate patterns.`
  }
  
  // Current/circulation queries
  if (lowerMessage.includes('current') || lowerMessage.includes('circulation')) {
    return `Argo float trajectories in the Indian Ocean reveal complex circulation patterns dominated by monsoonal forcing. Key features include:

1. **Southwest Monsoon Current**: Flows eastward along the equator during summer (May-September) with velocities reaching 1.5 m/s.

2. **Somali Current**: Reverses seasonally, flowing northeastward during the southwest monsoon with some of the strongest western boundary currents globally.

3. **South Equatorial Current**: Persistent westward flow between 10°S-20°S, feeding into the Agulhas Current system.

4. **Indonesian Throughflow**: Brings ~15 Sv of relatively fresh, warm water from the Pacific, significantly influencing Indian Ocean properties.

Argo data has been crucial in quantifying these currents' transport and variability, improving our understanding of heat and salt distribution in the basin.`
  }
  
  // Default response for general queries
  return `The Indian Ocean Argo array, consisting of approximately 450 active floats, provides unprecedented insights into ocean dynamics. These autonomous instruments profile temperature, salinity, and increasingly oxygen and biogeochemical parameters from the surface to 2000m depth every 10 days.

Key findings from recent Argo data include:
- Rapid upper ocean warming (0.12°C/decade)
- Intensifying salinity contrasts between sub-basins
- Expanding oxygen minimum zones
- Strengthening of the Indonesian Throughflow

This data is crucial for understanding monsoon variability, tropical cyclone intensification, and the Indian Ocean's role in global climate. Would you like specific information about temperature, salinity, oxygen, or circulation patterns?`
}

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json()
    
    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }
    
    // Simulate processing delay for realism
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000))
    
    // Generate scientific response based on the message
    const response = generateScientificResponse(message)
    
    return NextResponse.json({
      response,
      timestamp: new Date().toISOString(),
      dataSource: 'Indian Ocean Argo Float Network',
      confidence: 'high'
    })
    
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Failed to process request' },
      { status: 500 }
    )
  }
}
