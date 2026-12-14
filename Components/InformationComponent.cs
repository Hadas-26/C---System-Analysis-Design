using Microsoft.AspNetCore.Mvc;

namespace MedicaidEmploymentVerificationApplication.Components
{
    public class InformationComponent : ViewComponent
    {
        public IViewComponentResult Invoke(string headingText, string bodyText)
        {
            return View((headingText, bodyText));
        }
    }
}
