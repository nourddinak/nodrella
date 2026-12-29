// Package legacy finds files made before v0.10, when Nodrella was called Fleetwatch.
package legacy

import "os"

// Path is old when it exists on this machine, else new.
func Path(old, new string) string {
	if _, err := os.Stat(old); err == nil {
		return old
	}
	return new
}
