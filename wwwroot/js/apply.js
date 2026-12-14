/*
 * Written by Josh Green
 */

{

    const VolunteerStatus = document.getElementById('VolunteerStatus');
    const VolunteerHoursField = document.getElementById('VolunteerHoursField');

    if (VolunteerStatus.value === 'Active') {
        VolunteerHoursField.classList.remove('d-none');
    }
    else {
        VolunteerHoursField.classList.add('d-none');
    }

    VolunteerStatus.addEventListener('change', function () {

        if (VolunteerStatus.value === 'Active') {
            VolunteerHoursField.classList.remove('d-none');
            VolunteerHoursField.disabled = false;
            VolunteerHoursField.required = true;
        }
        else {
            VolunteerHoursField.classList.add('d-none');
            VolunteerHoursField.querySelector('input').value = ''; //Reset the input value when the field is hidden
            VolunteerHoursField.disabled = true;
            VolunteerHoursField.required = false;

        }

    });

    const EmploymentStatus = document.getElementById('EmploymentStatus');
    const EmploymentField = document.getElementById('EmploymentField');

    if (EmploymentStatus.value === 'EmployedHalftime' || EmploymentStatus.value === 'EmployedFulltime') {
        EmploymentField.classList.remove('d-none');
    }
    else {
        EmploymentField.classList.add('d-none');
    }

    EmploymentStatus.addEventListener('change', function () {

        if (EmploymentStatus.value === 'EmployedHalftime' || EmploymentStatus.value === 'EmployedFulltime') {
            EmploymentField.classList.remove('d-none');
            EmploymentField.disabled = false;
            EmploymentField.required = true;
        }
        else {
            EmploymentField.classList.add('d-none');
            EmploymentField.disabled = true;
            EmploymentField.required = false;

            EmploymentField.querySelector('input').value = ''; //Reset the input value when the field is hidden
        }
    });

    const EducationStatus = document.getElementById('EducationStatus');
    const EducationField = document.getElementById('EducationField');

    if (EducationStatus.value === 'FullTime' || EducationStatus.value === 'PartTime') {
        EducationField.classList.remove('d-none');
    }
    else {
        EducationField.classList.add('d-none');
    }

    EducationStatus.addEventListener('change', function () {

        if (EducationStatus.value === 'FullTime' || EducationStatus.value === 'PartTime') {
            EducationField.classList.remove('d-none');
            EducationField.required = true;
            EducationField.disabled = false;
        }
        else {
            EducationField.classList.add('d-none');
            EducationField.querySelector('input').value = ''; //Reset the input value when the field is hidden
            EducationField.required = false;
            EducationField.disabled = true;
        }
    });

}
