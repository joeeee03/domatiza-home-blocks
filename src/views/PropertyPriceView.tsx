/**
 * Precio de la tarjeta de propiedad. Recibe el texto ya formateado
 * («USD 120.000», «$ 450.000 /mes») y muestra la moneda y el «/mes» más
 * chicos que el número, que es lo que se lee primero. Si el texto no
 * tiene esa forma (ej. «Consultar»), se muestra tal cual.
 */
const PRICE_PARTS = /^(USD|U\$S|ARS|\$)\s*(.*?\d.*?)(?:\s*(\/\s*mes))?$/;

export function PropertyPriceView({ label }: { label: string }) {
  const parts = PRICE_PARTS.exec(label.trim());
  if (!parts) return <div className="property-price">{label}</div>;
  const [, currency, amount, period] = parts;
  return (
    <div className="property-price">
      <span className="property-price-currency">{currency}</span> {amount}
      {period && <span className="property-price-period"> {period.replace(/\s+/g, '')}</span>}
    </div>
  );
}
