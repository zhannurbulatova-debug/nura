import React from 'react';
import { FarmerSkinId } from '../types/farm';
import { FARMER_SKINS } from '../data/farmData';

interface FarmerSpriteProps {
  skinId: FarmerSkinId;
  facing?: 'left' | 'right';
  isWalking?: boolean;
  className?: string;
}

export const FarmerSprite: React.FC<FarmerSpriteProps> = ({
  skinId,
  facing = 'right',
  isWalking = false,
  className = 'w-11 h-12 sm:w-14 sm:h-16',
}) => {
  const skin = FARMER_SKINS[skinId] ?? FARMER_SKINS.classic;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{
        transform: facing === 'left' ? 'scaleX(-1)' : undefined,
        transition: 'transform 160ms ease-out',
      }}
    >
      <svg
        viewBox="0 0 48 58"
        className={`${className} overflow-visible drop-shadow-md`}
        aria-hidden="true"
      >
        {/* Dynamic Ground Shadow */}
        <ellipse
          cx="24"
          cy="53"
          rx={isWalking ? 9.5 : 11.5}
          ry="3.6"
          fill="rgba(35,25,12,0.28)"
        />

        {/* Animated Walking Body Group */}
        <g className={isWalking ? 'animate-walk-bob' : 'animate-gentle-bob'}>
          {/* Back Arm */}
          <g className={isWalking ? 'animate-walk-arm-right' : ''}>
            <rect
              x="31.5"
              y="26.5"
              width="5.5"
              height="11.5"
              rx="2.7"
              fill={skin.shirtColor}
              stroke="rgba(45,30,15,0.28)"
              strokeWidth="1"
            />
            <circle cx="34.2" cy="38.5" r="2.4" fill={skin.skinTone} stroke="rgba(45,30,15,0.2)" strokeWidth="0.8" />
          </g>

          {/* Left Leg & Boot */}
          <g className={isWalking ? 'animate-walk-leg-left' : ''}>
            <rect x="16.5" y="40" width="5.5" height="9" rx="2.4" fill={skin.overallsColor} stroke="rgba(0,0,0,0.22)" strokeWidth="0.9" />
            <path d="M16 47.5 Q16 46 19 46 L22.5 46 Q24 46 24 48.5 L24 50.5 Q24 51.5 22 51.5 L17 51.5 Q15.5 51.5 16 47.5 Z" fill="#5c2d0c" stroke="#291202" strokeWidth="0.9" />
          </g>

          {/* Right Leg & Boot */}
          <g className={isWalking ? 'animate-walk-leg-right' : ''}>
            <rect x="26" y="40" width="5.5" height="9" rx="2.4" fill={skin.overallsColor} stroke="rgba(0,0,0,0.22)" strokeWidth="0.9" />
            <path d="M25.5 47.5 Q25.5 46 28.5 46 L32 46 Q33.5 46 33.5 48.5 L33.5 50.5 Q33.5 51.5 31.5 51.5 L26.5 51.5 Q25 51.5 25.5 47.5 Z" fill="#5c2d0c" stroke="#291202" strokeWidth="0.9" />
          </g>

          {/* Torso / Shirt + Overalls */}
          <rect
            x="14.5"
            y="25.5"
            width="19"
            height="16.5"
            rx="5"
            fill={skin.shirtColor}
            stroke="rgba(45,30,15,0.28)"
            strokeWidth="1.2"
          />
          <path
            d="M15 31.5 L33 31.5 L33 39.5 Q33 43 29.5 43 L18.5 43 Q15 43 15 39.5 Z"
            fill={skin.overallsColor}
            stroke="rgba(25,18,10,0.26)"
            strokeWidth="1.1"
          />
          {/* Straps & Pocket */}
          <rect x="17" y="26" width="3.2" height="6.5" rx="1" fill={skin.overallsColor} />
          <rect x="27.8" y="26" width="3.2" height="6.5" rx="1" fill={skin.overallsColor} />
          <circle cx="18.6" cy="33" r="1.2" fill="#fde047" />
          <circle cx="29.4" cy="33" r="1.2" fill="#fde047" />
          <rect x="20.5" y="34.5" width="7" height="5" rx="1.5" fill="rgba(255,255,255,0.16)" stroke="rgba(0,0,0,0.14)" strokeWidth="0.8" />

          {/* Scarf / Collar Detail */}
          {skin.scarfColor ? (
            <g>
              <path
                d="M15.5 25.5 Q24 30 32.5 25.5 L31 28.8 Q24 31.5 17 28.8 Z"
                fill={skin.scarfColor}
                stroke="rgba(0,0,0,0.16)"
                strokeWidth="0.8"
              />
              <path d="M26.5 28 L29.5 34.5 L25.5 35 Z" fill={skin.scarfColor} />
            </g>
          ) : (
            <path d="M19 25.5 L24 28.5 L29 25.5" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="1.4" strokeLinecap="round" />
          )}

          {/* Front Arm */}
          <g className={isWalking ? 'animate-walk-arm-left' : ''}>
            <rect
              x="11"
              y="26.5"
              width="5.5"
              height="11.5"
              rx="2.7"
              fill={skin.shirtColor}
              stroke="rgba(45,30,15,0.28)"
              strokeWidth="1"
            />
            <circle cx="13.8" cy="38.5" r="2.4" fill={skin.skinTone} stroke="rgba(45,30,15,0.2)" strokeWidth="0.8" />
          </g>

          {/* Head & Expressive Face */}
          <ellipse cx="14.6" cy="18.5" rx="1.8" ry="2.4" fill={skin.skinTone} stroke="rgba(45,30,15,0.2)" strokeWidth="0.8" />
          <ellipse cx="33.4" cy="18.5" rx="1.8" ry="2.4" fill={skin.skinTone} stroke="rgba(45,30,15,0.2)" strokeWidth="0.8" />
          <circle
            cx="24"
            cy="17.8"
            r="9.5"
            fill={skin.skinTone}
            stroke="rgba(45,30,15,0.24)"
            strokeWidth="1.2"
          />

          {/* Soft Hair Curls */}
          <path
            d="M14.5 16.5 C15 9.5, 33 9.5, 33.5 16.5 C30 13, 27 14.5, 24 12.8 C21 14.5, 18 13, 14.5 16.5 Z"
            fill={skin.hairColor}
          />
          {skin.id === 'gardener' && (
            <path d="M14.5 18 Q13 24 15.5 26" fill="none" stroke={skin.hairColor} strokeWidth="2.8" strokeLinecap="round" />
          )}

          {/* Expressive Eyes with Catchlights */}
          <ellipse cx="20.6" cy="18.2" rx="1.4" ry="1.65" fill="#292524" />
          <ellipse cx="27.8" cy="18.2" rx="1.4" ry="1.65" fill="#292524" />
          <circle cx="21.1" cy="17.6" r="0.55" fill="#ffffff" />
          <circle cx="28.3" cy="17.6" r="0.55" fill="#ffffff" />

          {/* Rosy Cheeks & Warm Smile */}
          <ellipse cx="18.2" cy="20.6" rx="1.9" ry="1.1" fill="#fb7185" opacity="0.55" />
          <ellipse cx="30" cy="20.6" rx="1.9" ry="1.1" fill="#fb7185" opacity="0.55" />
          <path
            d="M21.8 21.5 Q24.2 23.8 26.8 21.5"
            fill="none"
            stroke="#9a3412"
            strokeWidth="1.35"
            strokeLinecap="round"
          />

          {/* Rich Hat Styles */}
          {skin.hatType === 'straw' && (
            <g>
              <ellipse cx="24" cy="11.5" rx="15.5" ry="4.2" fill={skin.hatColor} stroke="#a16207" strokeWidth="1.2" />
              <path d="M15.5 11 C15.5 4.2, 32.5 4.2, 32.5 11 Z" fill={skin.hatColor} stroke="#a16207" strokeWidth="1.2" />
              <path d="M17.5 8 L30.5 8" stroke="#ca8a04" strokeWidth="0.9" strokeDasharray="2 1.5" opacity="0.6" />
              <rect x="15.5" y="9" width="17" height="2.4" rx="0.8" fill={skin.hatAccent} />
              <circle cx="30.5" cy="9.5" r="2.1" fill="#fef08a" stroke="#ca8a04" strokeWidth="0.8" />
            </g>
          )}
          {skin.hatType === 'sunhat' && (
            <g>
              <path d="M8.5 12.5 Q24 16 39.5 12.5 Q37 9 24 9 Q11 9 8.5 12.5 Z" fill={skin.hatColor} stroke="#ca8a04" strokeWidth="1.2" />
              <path d="M15.5 11.2 C16.5 4.8, 31.5 4.8, 32.5 11.2 Z" fill={skin.hatColor} stroke="#ca8a04" strokeWidth="1.2" />
              <rect x="15.5" y="9.2" width="17" height="2.2" fill={skin.hatAccent} />
              <circle cx="30.5" cy="9.8" r="2.4" fill="#f43f5e" />
              <circle cx="30.5" cy="9.8" r="0.9" fill="#fde047" />
            </g>
          )}
          {skin.hatType === 'chef' && (
            <g>
              <path
                d="M15.5 11.5 C11.5 6, 17 0.5, 24 2.5 C31 0.5, 36.5 6, 32.5 11.5 Z"
                fill={skin.hatColor}
                stroke={skin.hatAccent}
                strokeWidth="1.3"
              />
              <path d="M20 4.5 L20.5 9.5 M24 3.5 L24 9.5 M28 4.5 L27.5 9.5" stroke="#e2e8f0" strokeWidth="1" strokeLinecap="round" />
              <rect x="16" y="10" width="16" height="3.2" rx="1.2" fill={skin.hatColor} stroke={skin.hatAccent} strokeWidth="1.2" />
            </g>
          )}
          {skin.hatType === 'beanie' && (
            <g>
              <path d="M14.5 13 C14.5 4.5, 33.5 4.5, 33.5 13 Z" fill={skin.hatColor} stroke="#7c2d12" strokeWidth="1.2" />
              <rect x="14" y="10.5" width="20" height="3.8" rx="1.8" fill={skin.hatAccent} stroke="#7c2d12" strokeWidth="1" />
              <circle cx="24" cy="4.2" r="3" fill={skin.hatAccent} stroke="#7c2d12" strokeWidth="0.9" />
            </g>
          )}
          {skin.hatType === 'cap' && (
            <g>
              <path d="M15 12 C15 5, 33 5, 33 12 Z" fill={skin.hatColor} stroke={skin.hatAccent} strokeWidth="1.2" />
              <path d="M21 11 L37.5 12.2 C37.5 14, 29 14, 21 13 Z" fill={skin.hatAccent} />
              <circle cx="24" cy="8.5" r="2" fill="#fef08a" />
            </g>
          )}
          {skin.hatType === 'hood' && (
            <g>
              <path
                d="M12.5 18.5 C12.5 4.5, 35.5 4.5, 35.5 18.5 C34 10.5, 14 10.5, 12.5 18.5 Z"
                fill={skin.hatColor}
                stroke="#1e1b4b"
                strokeWidth="1.2"
              />
              <circle cx="24" cy="7.5" r="1.9" fill={skin.hatAccent} />
              <circle cx="19" cy="9.5" r="0.9" fill="#fde68a" opacity="0.8" />
              <circle cx="29" cy="9.5" r="0.9" fill="#fde68a" opacity="0.8" />
            </g>
          )}
        </g>
      </svg>
    </div>
  );
};
