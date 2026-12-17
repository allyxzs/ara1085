.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1085 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1085 demo

grafico:
	./bin/ara1085 grafico assets/grafico.svg

serve:
	./bin/ara1085 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1085 grafico /tmp/ara1085-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1085-grafico-check.svg
	./bin/ara1085 demo > /dev/null
	./bin/ara1085 analyze exemplo/postes.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
