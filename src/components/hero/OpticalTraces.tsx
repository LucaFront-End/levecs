import { memo } from 'react';

// Los trazos se desvanecen antes de la apertura para dejar libre el segundo panel.
export const OpticalTraces = memo(function OpticalTraces() {
  return (
    <svg viewBox="0 0 1000 1000" className="hero-traces" aria-hidden="true" fill="none">
      <defs>
        <linearGradient id="levecs-rays" x1="0" x2="1">
          <stop stopColor="#4598ff" stopOpacity="0" />
          <stop offset=".4" stopColor="#75aaf6" stopOpacity=".6" />
          <stop offset="1" stopColor="#6592ff" stopOpacity=".96" />
        </linearGradient>
      </defs>
      {[false,true].map(flip=>(
        <g key={String(flip)} transform={flip ? 'translate(1000 -28) scale(-1 1)' : undefined}>
          {[0,1,2,3,4,5].map((i)=>{
            const x = 28 + i*26;
            const y = 784 + i*19;
            const path = `M-139 ${y-29} H${x-56} l56 29 h${94+i*4} l207 -104`;
            return (
              <g key={i}>
                <path d={path} stroke="url(#levecs-rays)" strokeWidth="1.2" />
                {i%2 === 0 && <>
                  <circle cx={x+94+i*4} cy={y} r="4.2" fill="#6aafff" />
                  <path d={path} className="hero-ray" stroke="#3079ff" strokeWidth="2.5" strokeLinecap="round"
                    pathLength="100" strokeDasharray="5 95" style={{animationDelay: `-${i*.7 + (flip?1.2:0)}s`}} />
                </>}
              </g>
            );
          })}
          {[0,1,2].map(i=>
            <path key={i} d={`M-95 ${464+i*26}h142l285 145`} stroke="url(#levecs-rays)" strokeWidth="1.4" />
          )}
        </g>
      ))}
    </svg>
  );
});
