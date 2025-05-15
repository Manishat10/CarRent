import { Button } from "../../../components/Button";
import UplaodDrivingLicense from "../utils/UploadDrivingLicence";
import UploadPassport from "../utils/UploadPassport";

const DocumentsInformation = () => {
    return (
        <div className="">
            <div className=" text-xl md:text-3xl pb-5 font-semibold">Documents</div>
            <div className="pb-2">
                <UploadPassport />
            </div>
            <div className="pt-3">
                <UplaodDrivingLicense />
            </div>
            <div className="flex justify-end pt-5 pr-2">
                <Button variant="primary-s" className="lg:w-1/6 md:w-1/3 w-full py-2">
          Save Changes
                </Button>
            </div>
        </div>
    );
};

export default DocumentsInformation;
