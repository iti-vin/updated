import { Stack } from "@mantine/core";
import { PersonalInformation, AddressInformation, IndentificationsInformation } from "../section";
import { useProfileQuery } from "@shared/api/lookups";
import { useProfileStore } from "../../store";

export function PersonalInfoTab() {
  const { ...props } = useProfileStore();
  const { data } = useProfileQuery();
  if (!data) return undefined;

  const personalInfo = data.personalInformation;
  const address = personalInfo.address;
  const contact = personalInfo.contact;
  const identification = personalInfo.identification;

  return (
    <Stack>
      <PersonalInformation
        onClick={() => props.setEditPersonalInfo(true)}
        nationality={personalInfo.nationality.name}
        citizenship={personalInfo.citizenship.name}
        dateOfBirth={personalInfo.birthDate}
        placeOfBith={personalInfo.birthPlace}
        gender={personalInfo.gender.name}
        bloodType={personalInfo.bloodType.name}
        civilStatus={personalInfo.civilStatus.name}
        religion={personalInfo.religion.name}
        weight={personalInfo.weight}
        height={personalInfo.height}
        mobileNumber={contact.mobileNo}
        emailAddress={personalInfo.emailAddress}
      />
      <AddressInformation
        onClick={() => props.setEditAddressInfo(true)}
        presentAddress={address.home}
        zipCode={address.homeZipCode.name}
        landline={contact.telephoneNo}
        mobileNumber={contact.homePhoneNo}
        permanentAddress={address.provincial}
        permanentZipCode={address.provincialZipCode.name}
        permanentLandline={contact.provincialPhoneNo}
        permanentMobileNumber={contact.provincialPhoneNo}
      />
      <IndentificationsInformation
        sssNo={identification.sssNo}
        hdmfNo={identification.hdmfNo}
        philHealthNo={identification.phicNo}
        gsisNo={identification.gsisNo}
        driverLicense={identification.driversLicenseNo}
        tinNo={identification.tinNo}
        passportNo={identification.passportNo}
        rdoNo=""
      />
    </Stack>
  );
}
