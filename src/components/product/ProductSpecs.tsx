import React from 'react';

interface ProductSpecsProps {
  specs: {
    // General
    model?: string | null;
    series?: string | null;
    title?: string | null;
    warranty?: string | null;
    boxContents?: string | null;
    
    // Design
    type?: string | null;
    design?: string | null;
    openOrClosedBack?: string | null;
    fit?: string | null;
    
    // Performance
    driverType?: string | null;
    sensitivity?: string | null;
    frequencyResponse?: string | null;
    impedance?: string | null;
    
    // Physical Design
    eartipSize?: string | null;
    cableLength?: string | null;
    foldableDesign?: boolean | null;
    colours?: string | null;
    driverSize?: string | null;
    dimensions?: string | null;
    weight?: string | null;
    
    // Features
    replaceableEarbuds?: boolean | null;
    tangleFree?: boolean | null;
    callControl?: string | null;
    musicControl?: string | null;
    otherControl?: string | null;
    
    // Connectivity
    connector?: string | null;
    connectivity?: string | null;
    bluetoothVersion?: string | null;
    bluetoothRange?: string | null;
    bluetoothFeatures?: string | null;
    
    // Microphone
    microphone?: boolean | null;
    
    // Compatibility
    compatibleModels?: string | null;
    
    // Battery
    batteryType?: string | null;
    batteryLife?: string | null;
    batteryCapacity?: string | null;
    chargingType?: string | null;
    playbackTime?: string | null;
    chargingTime?: string | null;
    
    // ANC
    anc?: boolean | null;
    
    // Water Resistance
    waterResistance?: string | null;
  };
}

export const ProductSpecs: React.FC<ProductSpecsProps> = ({ specs }) => {
  const generalSpecs = [
    { label: 'Model', value: specs.model },
    { label: 'Series', value: specs.series },
    { label: 'Title', value: specs.title },
    { label: 'Warranty', value: specs.warranty },
    { label: 'Box Contents', value: specs.boxContents },
  ].filter(item => item.value);

  const designSpecs = [
    { label: 'Type', value: specs.type },
    { label: 'Design', value: specs.design },
    { label: 'Open/Closed Back', value: specs.openOrClosedBack },
    { label: 'Fit', value: specs.fit },
    { label: 'Eartip Size', value: specs.eartipSize },
  ].filter(item => item.value);

  const performanceSpecs = [
    { label: 'Driver Type', value: specs.driverType },
    { label: 'Driver Size', value: specs.driverSize },
    { label: 'Frequency Response', value: specs.frequencyResponse },
    { label: 'Impedance', value: specs.impedance },
    { label: 'Sensitivity', value: specs.sensitivity },
  ].filter(item => item.value);

  const physicalDesignSpecs = [
    { label: 'Dimensions', value: specs.dimensions },
    { label: 'Cable Length', value: specs.cableLength },
    { label: 'Foldable Design', value: specs.foldableDesign ? 'Yes' : 'No' },
    { label: 'Colours', value: specs.colours },
    { label: 'Weight', value: specs.weight },
  ].filter(item => item.value);

  const featuresSpecs = [
    { label: 'Replaceable Earbuds', value: specs.replaceableEarbuds ? 'Yes' : 'No' },
    { label: 'Tangle Free', value: specs.tangleFree ? 'Yes' : 'No' },
    { label: 'Call Control', value: specs.callControl },
    { label: 'Music Control', value: specs.musicControl },
    { label: 'Other Control', value: specs.otherControl },
  ].filter(item => item.value);

  const connectivitySpecs = [
    { label: 'Connectivity', value: specs.connectivity },
    { label: 'Connector', value: specs.connector },
    { label: 'Bluetooth Version', value: specs.bluetoothVersion },
    { label: 'Bluetooth Range', value: specs.bluetoothRange },
    { label: 'Bluetooth Features', value: specs.bluetoothFeatures },
  ].filter(item => item.value);

  const microphoneSpecs = [
    { label: 'Microphone', value: specs.microphone ? 'Yes' : 'No' },
  ].filter(item => item.value);

  const batterySpecs = [
    { label: 'Battery Type', value: specs.batteryType },
    { label: 'Battery Life', value: specs.batteryLife },
    { label: 'Playback Time', value: specs.playbackTime },
    { label: 'Battery Capacity', value: specs.batteryCapacity },
    { label: 'Charging Type', value: specs.chargingType },
    { label: 'Charging Time', value: specs.chargingTime },
  ].filter(item => item.value);

  const additionalSpecs = [
    { label: 'ANC', value: specs.anc ? 'Yes' : 'No' },
    { label: 'Water Resistance', value: specs.waterResistance },
    { label: 'Compatible Models', value: specs.compatibleModels },
  ].filter(item => item.value);

  const renderSpecGroup = (title: string, items: { label: string; value: string | boolean | null | undefined }[]) => {
    if (items.length === 0) return null;
    return (
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">{title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between py-2 px-3 bg-gray-50 rounded-lg">
              <span className="text-gray-600">{item.label}</span>
              <span className="font-medium text-gray-800 text-right">{String(item.value)}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {renderSpecGroup('General', generalSpecs)}
      {renderSpecGroup('Design', designSpecs)}
      {renderSpecGroup('Performance', performanceSpecs)}
      {renderSpecGroup('Physical Design', physicalDesignSpecs)}
      {renderSpecGroup('Features', featuresSpecs)}
      {renderSpecGroup('Connectivity', connectivitySpecs)}
      {renderSpecGroup('Microphone', microphoneSpecs)}
      {renderSpecGroup('Battery', batterySpecs)}
      {renderSpecGroup('Additional', additionalSpecs)}
    </div>
  );
};
