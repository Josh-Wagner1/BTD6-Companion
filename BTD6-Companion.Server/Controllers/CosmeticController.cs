using BTD6_Companion.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace BTD6_Companion.Server.Controllers
{
    public class CosmeticController : Controller
    {
        private readonly CosmeticService _service;
        public CosmeticController(CosmeticService service)
        {
            _service = service;
        }

        // GET: api/cosmetic
        [HttpGet]
        public ActionResult GetAll()
        {
            return Ok(_service.GetAll());
        }

        // GET: api/cosmetic/{name}
        [HttpGet("{name}")]
        public ActionResult GetByName(string name)
        {
            var cosmetic = _service.GetByName(name);

            if (cosmetic == null)
                return NotFound();

            return Ok(cosmetic);
        }
    }
}
