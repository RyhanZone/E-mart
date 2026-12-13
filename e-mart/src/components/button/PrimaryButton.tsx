type PrimaryButtonProps = {
    btnTxt: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
};

export default function PrimaryButton({
    btnTxt,
    type = "button",
    onClick,
}: PrimaryButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className="self-start rounded-[var(--border-radius-medium)] border border-[var(--salmon-pink)] bg-[var(--salmon-pink)] px-[15px] py-[8px] text-[var(--fs-9)] font-[var(--weight-700)] text-[var(--white)] transition-all duration-[var(--transition-timing)] ease-in-out hover:cursor-pointer hover:border-[var(--onyx)] hover:bg-[var(--onyx)]"
        >
            {btnTxt}
        </button>
    );
}
