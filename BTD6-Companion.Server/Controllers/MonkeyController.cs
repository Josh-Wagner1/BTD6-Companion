using BTD6_Companion.Server.Models.Base;
using BTD6_Companion.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace BTD6_Companion.Server.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MonkeyController : ControllerBase
    {
        private readonly MonkeyService _service;

        public MonkeyController(MonkeyService service)
        {
            _service = service;
        }

        // GET ALL:
        [HttpGet]
        public ActionResult<List<MonkeyModel>> GetAll()
        {
            return Ok(_service.GetAll());
        }

        // GET 1 by id:
        [HttpGet("{id:int}")]
        public ActionResult<MonkeyModel> GetById(int id)
        {
            var monkey = _service.GetById(id);

            if (monkey == null)
                return NotFound();

            return Ok(monkey);
        }

        // GET 1 by name:
        [HttpGet("{name}")]
        public ActionResult<MonkeyModel> GetByName(string name)
        {
            var monkey = _service.GetByName(name);

            if (monkey == null)
                return NotFound();

            return Ok(monkey);
        }

        // POST:
        [HttpPost]
        public ActionResult<MonkeyModel> Create(MonkeyModel monkey)
        {
            var createdMonkey = _service.Create(monkey);

            return CreatedAtAction(
                nameof(GetById),
                new { id = createdMonkey.Id },
                createdMonkey
            );
        }

        // PUT:
        [HttpPut("{id}")]
        public IActionResult Update(int id, MonkeyModel monkey)
        {
            bool success = _service.Update(id, monkey);

            if (!success)
                return NotFound();

            return NoContent();
        }

        // DELETE:
        [HttpDelete("{id}")]
        public IActionResult Delete(int id)
        {
            bool success = _service.Delete(id);

            if (!success)
                return NotFound();

            return NoContent();
        }
    }
}
