type SecondaryButtonProps = {
    btnTxt: string;
    type?: "button" | "submit" | "reset";
    onClick?: () => void;
};

export default function SecondaryButton({
    btnTxt,
    type = "button",
    onClick,
}: SecondaryButtonProps) {
    return (
        <button
            type={type}
            onClick={onClick}
            className="self-start rounded-[var(--border-radius-medium)] border border-[var(--salmon-pink)] bg-[var(--white)] px-[15px] py-[8px] text-[var(--fs-9)] font-[var(--weight-700)] text-[var(--salmon-pink)] transition-all duration-[var(--transition-timing)] ease-in-out hover:cursor-pointer hover:bg-[var(--salmon-pink)] hover:text-[var(--white)]"
        >
            {btnTxt}
        </button>
    );
}
