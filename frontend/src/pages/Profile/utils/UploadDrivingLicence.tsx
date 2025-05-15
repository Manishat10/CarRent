import UploadInput from "./UploadInput";

const UplaodDrivingLicense = () => {
    return (
        <>
            <div className="pb-3 font-medium">Drving License</div>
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
        </>
    );
};
export default UplaodDrivingLicense;
