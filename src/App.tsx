import CompoundModal from "./components/compound-components/02-with-context";
import PolymorphicButton from "./components/polymorphic-components/01-with-types";
import Counter from "./components/render-props/01-with-component";
import {
  CounterType1,
  CounterType2,
} from "./components/render-props/02-with-hooks";

function App() {
  return (
    <>
      <main className="w-full h-full flex gap-20 flex-col py-50">
        <section>
          <h2>1. Compound components </h2>
          <CompoundModal>
            <CompoundModal.Header>Custom Header</CompoundModal.Header>
            <CompoundModal.Body>
              ¿Te gustan los patrones de diseño?
            </CompoundModal.Body>
            <CompoundModal.Footer className="gap-10 items-center justify-center">
              <button
                type="button"
                className="px-4 py-2 cursor-pointer bg-gray-600 rounded"
              >
                No
              </button>
              <button
                type="button"
                className="px-4 py-2 bg-green-600 rounded cursor-pointer"
              >
                Si
              </button>
            </CompoundModal.Footer>
          </CompoundModal>
        </section>

        <section>
          <h2>2. Polymorphic components - As Pattern </h2>
          <div className="flex gap-5">
            <PolymorphicButton as="button" size="large">
              Soy un botón
            </PolymorphicButton>
            <PolymorphicButton as="a" size="large" href="#" target="_blank">
              Soy un link
            </PolymorphicButton>
          </div>
        </section>

        <section>
          <h2>3. Render props</h2>
          <div className="flex flex-col gap-5">
            <Counter
              render={(increase, decrease, count) => (
                <div>
                  <div className="flex gap-2">
                    <button
                      onClick={decrease}
                      className="px-4  bg-gray-600 rounded cursor-pointer"
                    >
                      -
                    </button>
                    <h1 className="text-4xl font-bold bg-gray-500 px-2 rounded inline-block w-20 text-center">
                      {count}
                    </h1>
                    <button
                      onClick={increase}
                      className="px-4  bg-green-600 rounded cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            />
            <h3 className=" mt-10">With hooks</h3>
            Type 1
            <CounterType1 />
            Type 2
            <CounterType2 />
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
