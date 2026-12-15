{
    let isPregnant = document.getElementById('PregnancyStatus');
    let isCaregiver = document.getElementById('CaregiverStatus');
    let isDisabled = document.getElementById('DisabledStatus');
    let isExempt = isPregnant.checked || isCaregiver.checked || isDisabled.checked;

    let volunteerDocsRequired = false;
    let employmentDocsRequired = false;
    let educationDocsRequired = false;

    let caregiverDocsRequired = false;
    let disabilityDocsRequired = false;
    let PregnancyDocsRequired = false;

    const requiredDocsSection = document.getElementById('requiredDocsSection');
    const VolunteerStatus = document.getElementById('VolunteerStatus');
    const EmploymentStatus = document.getElementById('EmploymentStatus');
    const EducationStatus = document.getElementById('EducationStatus');

    isPregnant.addEventListener('change', SetRequirements);
    isCaregiver.addEventListener('change', SetRequirements);
    isDisabled.addEventListener('change', SetRequirements);
    
    VolunteerStatus.addEventListener('change', SetRequirements);
    EmploymentStatus.addEventListener('change', SetRequirements);
    EducationStatus.addEventListener('change', SetRequirements);



    function AdjustRequiredDocs() {

        requiredDocsSection.innerHTML = '';

        if (!RequirementsPresent()) {
            requiredDocsSection.classList.add('d-none');
            return;
        }

        requiredDocsSection.classList.remove('d-none');

        if (isExempt) {

            requiredDocsSection.innerHTML += `
                    <div class="alert alert-info fade-in-effect-1" role="alert">
                        <strong>Note:</strong> Congrats, you may qualify for an exemption! See documentation requirements below.
                    </div>
                `;
            if (MoreThanOneExemption()) {
                requiredDocsSection.innerHTML += `
                    <div class="alert alert-info fade-in-effect-1" role="alert">
                        <strong>Note:</strong> You can supply documentation for 1 or more of
                        the exemption that you qualify for, but you do not need to submit documentation for more than 1.
                    </div>
                `;
            }
        }

        if (volunteerDocsRequired) {
            requiredDocsSection.innerHTML += `
                <div class="alert alert-warning fade-in-effect-1" role="alert">
                    <strong>Volunteer Documents:</strong> Please upload your volunteer hours documentation (e.g. time logs, supervisor verification).
                </div>
            `;
        }

        if (employmentDocsRequired) {
            requiredDocsSection.innerHTML += `
                <div class="alert alert-warning fade-in-effect-1" role="alert">
                    <strong>Employment Documents:</strong> Please upload proof of employment (e.g. pay stubs, employment verification).
                </div>
            `;
        }

        if (educationDocsRequired) {
            requiredDocsSection.innerHTML += `
                <div class="alert alert-warning fade-in-effect-1" role="alert">
                    <strong>Education Documents:</strong> Please upload your education documentation (e.g., transcripts).
                </div>
            `;
        }

        if (PregnancyDocsRequired) {
            requiredDocsSection.innerHTML += `
                <div class="alert alert-warning fade-in-effect-1" role="alert">
                    <strong>Pregnancy Documents:</strong> Please upload your Pregnancy documentation (e.g. letter from your caregiver).
                </div>
            `;
        }

        if (disabilityDocsRequired) {
            requiredDocsSection.innerHTML += `
                <div class="alert alert-warning fade-in-effect-1" role="alert">
                    <strong>Disability Documents:</strong> Please upload your disability documents (e.g. letter from your caregiver).
                </div>
            `;
        }

        if (caregiverDocsRequired) {
            requiredDocsSection.innerHTML += `
                <div class="alert alert-warning fade-in-effect-1" role="alert">
                    <strong>Caregiver Documents:</strong> Please upload your caregiver documentation (e.g. proof of relationship).
                </div>
            `;
        }
        

    }

    function SetRequirements() {
        isExempt = isPregnant.checked || isCaregiver.checked || isDisabled.checked;

        caregiverDocsRequired = isCaregiver.checked;
        PregnancyDocsRequired = isPregnant.checked;
        disabilityDocsRequired = isDisabled.checked;
        educationDocsRequired = !isExempt && (EducationStatus.value === 'FullTime' || EducationStatus.value === 'PartTime');
        employmentDocsRequired = !isExempt && (EmploymentStatus.value === 'EmployedHalftime' || EmploymentStatus.value === 'EmployedFulltime');
        volunteerDocsRequired = !isExempt && (VolunteerStatus.value === 'Active');

        AdjustRequiredDocs();
    }

    function RequirementsPresent() {
        
        return caregiverDocsRequired
            || PregnancyDocsRequired
            || disabilityDocsRequired
            || educationDocsRequired
            || employmentDocsRequired
            || volunteerDocsRequired;
    }

    function MoreThanOneExemption() {
        let exemptions = 0;
        if (caregiverDocsRequired) {
            exemptions += 1;
        }
        if (disabilityDocsRequired) {
            exemptions += 1;
        }
        if (PregnancyDocsRequired) {
            exemptions += 1;
        }
        return exemptions > 1;
    }

    SetRequirements();
}