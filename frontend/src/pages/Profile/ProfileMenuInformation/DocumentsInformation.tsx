import { Button } from "../../../components/Button";
import UplaodDrivingLicense from "../utils/UploadDrivingLicence";
import UploadPassport from "../utils/UploadPassport";

const DocumentsInformation=()=>{
    return(
        <div className="overflow-y-scroll no-scrollbar">
            <div className="text-3xl font-semibold pb-5">Documents</div>
            <div className="pb-2">
                <UploadPassport/>
            </div>
            <div className="pt-3">
                <UplaodDrivingLicense/>
            </div>
            <div className="flex justify-end pt-5 pr-2">
                <Button variant='primary-s' className="w-1/6 py-2">Save Changes</Button>
            </div>
        </div>
    );
};

export default DocumentsInformation;