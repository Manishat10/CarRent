import UploadInput from "./UploadInput";

const UplaodPassport = () => {
    return (
        <div>
            <div className="pb-3 font-medium">Passport Details</div>
            <div className="border-1 rounded-md grid">
                <div className="pl-2 grid-1">
                    <UploadInput
                        labelText="Front side"
                        onChange={() => {}}
                        inputId={""}
                    />
                </div>
                <div className="pl-2 pb-3 grid-2">
                    <UploadInput labelText="Back side" onChange={() => {}} inputId={""} />
                </div>
            </div>
        </div>
    );
};
export default UplaodPassport;
