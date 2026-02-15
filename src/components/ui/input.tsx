interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export default function Input({ error, ...props }: Props) {
  return (
    <div className="flex flex-col gap-1">
      <input
        {...props}
        className="bg-white/10 border border-white/30 rounded-lg p-3 
        focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
      />
      {error && (
        <p className="text-red-400 text-xs">{error}</p>
      )}
    </div>
  );
}
