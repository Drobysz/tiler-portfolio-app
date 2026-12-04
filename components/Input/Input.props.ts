export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    placeholder?: string;
    value?: string;
    label: string;
    name: string;
    error?: string | null;
    options?: string[];
    className?: string;
    colSpan?: number;
}