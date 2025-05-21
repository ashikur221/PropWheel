import { CommonPageWrapper } from "@/components/common/CommonPageWrapper";
import CreateAddBanner from "@/components/createAddComponent/CreateAddBanner";
import CreateAddContact from "@/components/createAddComponent/CreateAddContact";
import CreateAddForm from "@/components/createAddComponent/CreateAddForm";
import BuyOrSell from "@/components/homeComponents/BuyOrSell";
import { ScrollRestoration } from "react-router-dom";


const CreateAddPage = () => {
  return (
    <>
      <ScrollRestoration />
      <CreateAddBanner />
      <CommonPageWrapper>
        <CreateAddForm />
        <BuyOrSell />
      </CommonPageWrapper>

    </>
  );
};

export default CreateAddPage;
