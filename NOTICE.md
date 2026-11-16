# Attribution and release review

This package ports the HyperOS / Miuix component system — palette, typography
scale, control metrics, spring tables and page composition — from the references
recorded in the NewHu repository. Review those upstream attributions and licenses
before publishing, and include every required notice.

Two points matter for a public release:

1. **License.** The manifest says `UNLICENSED`, matching the NewHu project's
   current placeholder. Do not relabel this package under MIT, Apache-2.0 or any
   other license without the copyright holder's decision; the ported miuix
   reference material and any contributed assets must be cleared first.
2. **Trademarks and design assets.** "HyperOS" and "Miuix" are other parties'
   names. A published package should describe itself as *HyperOS-inspired* and
   must not ship their trademarks or proprietary design resources.

Nothing in this package is copied from another React Native UI library; the
implementations are independent ports of the public reference designs.
