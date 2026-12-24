import { forwardRef } from 'react';

const Bars = forwardRef<HTMLDivElement, { id?: string; color?: string }>(({ id, color }, ref) => (
  <div ref={ref} id={id} className="bars" aria-hidden="true" style={color ? ({ '--c': color } as React.CSSProperties) : undefined}>
    <i /><i /><i /><i /><i />
  </div>
));
Bars.displayName = 'Bars';
export default Bars;
