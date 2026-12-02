# Minimal makefile for Sphinx documentation
#

# Use virtualenv binaries if present, otherwise system binaries
VENV                := $(shell if [ -f .venv/bin/sphinx-build ]; then echo .venv/bin/; fi)
SPHINXOPTS          ?=
SPHINXBUILD         ?= $(VENV)sphinx-build
SPHINXMULTIVERSION  ?= $(VENV)sphinx-multiversion
SPHINXAUTOBUILD     ?= $(VENV)sphinx-autobuild
SPHINXINTL          ?= $(VENV)sphinx-intl
SOURCEDIR           = .
BUILDDIR            = _build
ACTIVE_BRANCH       := $(shell git symbolic-ref --short -q HEAD 2>/dev/null || git describe --tags --exact-match 2>/dev/null || echo "main")

# Put it first so that "make" without argument is like "make help".
help:
	@$(SPHINXBUILD) -M help "$(SOURCEDIR)" "$(BUILDDIR)" $(SPHINXOPTS) $(O)

.PHONY: help Makefile multiversion dutch-multiversion livehtml clean gettext update-po build-po dutch serve prod

# Translation workflow
LOCALE ?= nl

gettext:
	@rm -rf "$(BUILDDIR)/gettext"
	$(SPHINXBUILD) -b gettext "$(SOURCEDIR)" "$(BUILDDIR)/gettext" $(SPHINXOPTS)
	$(VENV)python -m _ext.modules_context "$(BUILDDIR)/gettext/sphinx.pot" "$(SOURCEDIR)"

update-po: gettext
	$(SPHINXINTL) update -p "$(BUILDDIR)/gettext" -l $(LOCALE)

build-po:
	$(SPHINXINTL) build

# Production build: compile translation catalogs, build multiversion EN + NL sites
prod: build-po multiversion dutch-multiversion
	@echo "[✓] Full production build completed successfully (EN + NL multi-version)."

# Build Dutch documentation (single-version for local preview; pass SPHINXOPTS="-a" after .mo changes)
dutch:
	@echo "[*] Building Dutch documentation..."
	$(SPHINXBUILD) -b html -D language=nl "$(SOURCEDIR)" "$(BUILDDIR)/html/nl" $(SPHINXOPTS)
	@echo "[✓] Dutch documentation built at $(BUILDDIR)/html/nl"

# Serve the built HTML documentation (both English root and /nl/)
serve:
	python3 -m http.server 8000 --directory "$(BUILDDIR)/html"

define run_smv
	@LATEST_TAG=$$(git tag -l --sort=-v:refname | grep -E '^v?[0-9]+(\.[0-9]+)*$$' | head -n 1); \
	if [ -n "$$LATEST_TAG" ]; then \
		TARGET_VERSION="$$LATEST_TAG"; \
		BRANCH_WHITELIST='^$$'; \
		TAG_WHITELIST='^v?[0-9]+(\.[0-9]+)*$$'; \
		echo "[*] ($(1)) Tags found. Building multi-version docs using tags (latest: $$TARGET_VERSION)..."; \
	else \
		TARGET_VERSION="$(ACTIVE_BRANCH)"; \
		TARGET_ESCAPED=$$(echo "$$TARGET_VERSION" | sed 's/\./\\./g'); \
		BRANCH_WHITELIST="^$${TARGET_ESCAPED}\$$"; \
		TAG_WHITELIST='^$$'; \
		echo "[*] ($(1)) No tags found. Using branch $$TARGET_VERSION for multi-version docs..."; \
	fi; \
	SMV_BRANCH_WHITELIST="$$BRANCH_WHITELIST" SMV_TAG_WHITELIST="$$TAG_WHITELIST" SMV_LATEST_VERSION="$$TARGET_VERSION" $(SPHINXMULTIVERSION) $(3) -D smv_branch_whitelist="$$BRANCH_WHITELIST" -D smv_tag_whitelist="$$TAG_WHITELIST" -D smv_latest_version="$$TARGET_VERSION" "$(SOURCEDIR)" "$(2)" $(SPHINXOPTS); \
	mkdir -p "$(2)"; \
	if [ -f "$(2)/$$TARGET_VERSION/404.html" ]; then cp "$(2)/$$TARGET_VERSION/404.html" "$(2)/404.html"; fi; \
	echo "<!DOCTYPE html><html><head><meta http-equiv=\"refresh\" content=\"0; url=$(4)$$TARGET_VERSION/index.html\"><script>window.location.replace(\"$(4)$$TARGET_VERSION/index.html\" + window.location.search + window.location.hash);</script></head><body><p>Redirecting to <a href=\"$(4)$$TARGET_VERSION/index.html\">$$TARGET_VERSION</a>...</p></body></html>" > "$(2)/index.html"; \
	cp -rf _static/* "$(2)/$$TARGET_VERSION/_static/" 2>/dev/null || true; \
	echo "[✓] ($(1)) Multi-version build complete -> $(4)$$TARGET_VERSION/index.html"
endef

# Build multi-version English documentation (tags if present, otherwise active branch)
multiversion:
	@echo "[*] Ensuring git safe directory..."
	@git config --global --add safe.directory "$$(pwd)" 2>/dev/null || true
	@echo "[*] Fetching remote tags..."
	@git fetch --tags --quiet 2>/dev/null || true
	@rm -rf "$(BUILDDIR)/html"
	$(call run_smv,en,$(BUILDDIR)/html,,/)

# Build multi-version Dutch documentation under /nl/<version>/
dutch-multiversion:
	$(call run_smv,nl,$(BUILDDIR)/html/nl,-D language=nl,/nl/)

# Live preview server with auto-rebuild (shows current working tree / uncommitted changes)
livehtml:
	$(SPHINXAUTOBUILD) --ignore "$(BUILDDIR)/*" --ignore "locale/*" "$(SOURCEDIR)" "$(BUILDDIR)/html" $(SPHINXOPTS)

# Clean build directory
clean:
	rm -rf $(BUILDDIR)/*

# Catch-all target: route all unknown targets to Sphinx using the new
# "make mode" option.  $(O) is meant as a shortcut for $(SPHINXOPTS).
%: Makefile
	@$(SPHINXBUILD) -M $@ "$(SOURCEDIR)" "$(BUILDDIR)" $(SPHINXOPTS) $(O)
