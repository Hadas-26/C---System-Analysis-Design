/*
 * Written by Josh Green
 */

using Microsoft.AspNetCore.Identity;
using MedicaidEmploymentVerificationApplication.Models;

namespace MedicaidEmploymentVerificationApplication.Utilities
{
    public static class DataSeeder
    {
        public static async Task SeedIdentities(IServiceProvider serviceProvider, IConfiguration configuration)
        {
            var userManager = serviceProvider.GetRequiredService<UserManager<User>>();

            string name = configuration["SeedEmployee:Username"] ?? throw new Exception($"{nameof(SeedIdentities)}: Employee username was null");
            if (await userManager.FindByNameAsync(name) == null)
            {
                string password = configuration["SeedEmployee:Password"] ??
                    throw new InvalidOperationException("DataSeeder could not find Employee Password. SeedEmployee:Password is not configured");

                var user = new User
                {
                    FirstName = configuration["SeedEmployee:FirstName"] ?? throw new Exception($"{nameof(SeedIdentities)}: Employee username was null"),
                    LastName = configuration["SeedEmployee:LastName"] ?? throw new Exception($"{nameof(SeedIdentities)}: Employee last name was null"),
                    UserName = configuration["SeedEmployee:Username"],
                };

                var result = await userManager.CreateAsync(user, password);

                if(!result.Succeeded)
                {
                    throw new InvalidOperationException(string.Join("; ", result.Errors.Select(e => e.Description)));
                }
                await userManager.AddToRoleAsync(user, "Employee");
            }

            string applicantName = configuration["SeedApplicant:Username"] ?? throw new Exception($"{nameof(SeedIdentities)}: Applicant username was null");
            if (await userManager.FindByNameAsync(applicantName) == null)
            {
                string password = configuration["SeedApplicant:Password"] ??
                    throw new InvalidOperationException("DataSeeder could not find Employee Password. SeedEmployee:Password is not configured");

                var user = new User
                {
                    FirstName = configuration["SeedApplicant:FirstName"] ?? throw new Exception($"{nameof(SeedIdentities)}: Applicant first name was null"),
                    LastName = configuration["SeedApplicant:LastName"] ?? throw new Exception($"{nameof(SeedIdentities)}: Applicant last name was null"),
                    UserName = configuration["SeedApplicant:Username"],
                };

                var result = await userManager.CreateAsync(user, password);

                if(!result.Succeeded)
                {
                    throw new InvalidOperationException(string.Join("; ", result.Errors.Select(e => e.Description)));
                }
                await userManager.AddToRoleAsync(user, "Applicant");
            }

            
        }
    }
}
