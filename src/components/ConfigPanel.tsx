'use client';

import Image from 'next/image';
import {
  WatchConfig,
  CaseOption,
  DialOption,
  HandsOption,
  StrapOption,
  caseLabels,
  dialLabels,
  handsLabels,
  strapLabels,
  caseImages,
  dialImages,
  handsImages,
  strapImages,
} from '@/types/watch';

interface ConfigPanelProps {
  config: WatchConfig;
  onConfigChange: (config: WatchConfig) => void;
}

const caseOptions: CaseOption[] = ['noir', 'argente', 'dore'];
const dialOptions: DialOption[] = ['noir', 'bleu'];
const handsOptions: HandsOption[] = ['noires', 'argentees', 'dorees'];
const strapOptions: StrapOption[] = [
  'noir_blanc',
  'bleu_blanc',
  'noir_croco',
  'marron_croco',
  'bleu_croco',
  'caoutchouc_noir',
  'caoutchouc_bleu',
  'caoutchouc_orange',
];

export default function ConfigPanel({ config, onConfigChange }: ConfigPanelProps) {
  return (
    <div className="space-y-6 p-6 bg-zinc-950 border border-white/10 max-h-[600px] overflow-y-auto">
      {/* Boîtier */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-white/80 tracking-wider uppercase">Boîtier</h4>
        <div className="flex gap-2">
          {caseOptions.map((option) => (
            <button
              key={option}
              onClick={() => onConfigChange({ ...config, caseOption: option })}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                config.caseOption === option
                  ? 'border-white ring-2 ring-white/20'
                  : 'border-white/20 hover:border-white/40'
              }`}
              title={caseLabels[option]}
            >
              <img
                src={caseImages[option]}
                alt={caseLabels[option]}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
        <p className="text-white/40 text-xs">{caseLabels[config.caseOption]}</p>
      </div>

      {/* Cadran */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-white/80 tracking-wider uppercase">Cadran</h4>
        <div className="flex gap-2">
          {dialOptions.map((option) => (
            <button
              key={option}
              onClick={() => onConfigChange({ ...config, dialOption: option })}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                config.dialOption === option
                  ? 'border-white ring-2 ring-white/20'
                  : 'border-white/20 hover:border-white/40'
              }`}
              title={dialLabels[option]}
            >
              <img
                src={dialImages[option]}
                alt={dialLabels[option]}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
        <p className="text-white/40 text-xs">{dialLabels[config.dialOption]}</p>
      </div>

      {/* Aiguilles */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-white/80 tracking-wider uppercase">Aiguilles</h4>
        <div className="flex gap-2">
          {handsOptions.map((option) => (
            <button
              key={option}
              onClick={() => onConfigChange({ ...config, handsOption: option })}
              className={`relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                config.handsOption === option
                  ? 'border-white ring-2 ring-white/20'
                  : 'border-white/20 hover:border-white/40'
              }`}
              title={handsLabels[option]}
            >
              <img
                src={handsImages[option]}
                alt={handsLabels[option]}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
        <p className="text-white/40 text-xs">{handsLabels[config.handsOption]}</p>
      </div>

      {/* Bracelet */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-white/80 tracking-wider uppercase">Bracelet</h4>
        <div className="grid grid-cols-4 gap-2">
          {strapOptions.map((option) => (
            <button
              key={option}
              onClick={() => onConfigChange({ ...config, strapOption: option })}
              className={`relative w-full aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                config.strapOption === option
                  ? 'border-white ring-2 ring-white/20'
                  : 'border-white/20 hover:border-white/40'
              }`}
              title={strapLabels[option]}
            >
              <img
                src={strapImages[option]}
                alt={strapLabels[option]}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
        <p className="text-white/40 text-xs">{strapLabels[config.strapOption]}</p>
      </div>

      {/* Résumé de la configuration */}
      <div className="pt-4 border-t border-white/10">
        <h4 className="text-sm font-medium text-white/80 tracking-wider uppercase mb-3">Votre configuration</h4>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-white/40">Boîtier</span>
            <span className="text-white">{caseLabels[config.caseOption]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Cadran</span>
            <span className="text-white">{dialLabels[config.dialOption]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Aiguilles</span>
            <span className="text-white">{handsLabels[config.handsOption]}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/40">Bracelet</span>
            <span className="text-white">{strapLabels[config.strapOption]}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
