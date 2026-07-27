type WeaveDividerProps = {
  className?: string;
};

/**
 * Separador de sección: dos hebras entrelazadas.
 * Es el elemento firma de ILLANTU — referencia sutil al oficio textil andino,
 * usado para marcar transiciones entre secciones en lugar de líneas genéricas.
 */
export default function WeaveDivider({ className = "" }: WeaveDividerProps) {
  return (
    <div
      role="presentation"
      aria-hidden="true"
      className={`hilo-divider ${className}`}
    />
  );
}
