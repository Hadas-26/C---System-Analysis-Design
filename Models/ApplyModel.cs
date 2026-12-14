/*
 * Written by Josh Green
 */

using System.ComponentModel.DataAnnotations;
using MedicaidEmploymentVerificationApplication.CustomAttributes;
using Microsoft.AspNetCore.Mvc.ModelBinding.Validation;

namespace MedicaidEmploymentVerificationApplication.Models
{
    public class ApplyModel
    {
        [Required(ErrorMessage = "Please enter your first name.")]
        public string FirstName { get; set; } = string.Empty;

        [StringLength(1, MinimumLength = 0, ErrorMessage = "Middle initial should be 1 character in length.")]
        public string? MiddleInitial { get; set; }

        [Required(ErrorMessage = "Please enter your last name.")]
        public string LastName { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please select a sex.")]
        public string Sex { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter your street address.")]
        public string StreetAddress { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please the city you live in.")]
        public string City { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter your State.")]
        [RequiredString(["Missouri","MO"], ErrorMessage = "To qualify for Missouri HealthNet, you must live in Missouri (MO).")]
        public string State { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter your zip code.")]
        [Length(5, 5)]
        public string ZipCode { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter your phone number.")]
        [Phone(ErrorMessage = "Phone number is in an invalid format.")]
        public string PhoneNumber { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please enter your Email.")]
        [EmailAddress(ErrorMessage = "Email is in an invalid format.")]
        public string EmailAddress { get; set; } = string.Empty;

        [Required(ErrorMessage = "Please select your current volunteer status.")]
        public string VolunteerStatus { get; set; } = string.Empty;

        public decimal? VolunteerHours { get; set; }

        [Required(ErrorMessage = "Please select your current employment status.")]
        public string EmploymentStatus { get; set; } = string.Empty;

        public decimal? HourlyRate { get; set; }

        public string? EmployerName {  get; set; }

        [Required(ErrorMessage = "Please select your current education status.")]
        public string EducationStatus { get; set; } = string.Empty;

        public decimal? EducationHours { get; set; }

        [Required(ErrorMessage = "Please s yelect your current marital status.")]
        public string MaritalStatus { get; set; } = string.Empty;

        public bool DisabilityStatus { get; set; }

        public bool PregnancyStatus { get; set; }

        public bool PrimaryCaregiverStatus { get; set; }

        
        public List<IFormFile>? Documents { get; set; } = new();

        public string UserId { get; set; } = string.Empty;
    }
}
